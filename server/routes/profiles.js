const express = require("express");
const router = express.Router();
const User = require("../models/user");
const DeletedUser = require("../models/deletedUser");
const catchAsync = require("../utils/catchAsync");
const bcrypt = require("bcrypt");
const joiSchema = require("../utils/joiSchema");
const loggedIn = require("../middleware/loggedIn");
const isAdmin = require("../middleware/isAdmin");
// const {
//   incrementDeletedUserCount,
//   decrementUserCount,
//   incrementUserCount,
// } = require("../utils/counts.js");
// const isAdminOrOwner = require("../middleware/isAdminOrOwner");

router.use(loggedIn);

//TO CREATE NEW USER
router.post(
  "/createProfile",
  isAdmin,
  catchAsync(async (req, res) => {
    const { error } = joiSchema.validate(req.body);

    if (error) {
      return res.json({
        status: 400,
        success: false,
        message: error.details[0].message,
      });
    }
    const {
      username,
      name,
      email,
      authId,
      profilePicture,
      password,
      collegename,
      branchname,
      year,
      isAdmin,
    } = req.body;

    // Check if username is already taken
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.json({
        status: 400,
        success: false,
        message: "Username is already taken.",
      });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      name,
      email,
      password: hashedPassword,
      authId,
      profilePicture,
      collegename,
      branchname,
      year,
      isAdmin,
    });

    const savedUser = await newUser.save();
    // await incrementUserCount();
    res.json({
      success: true,
      status: 201,
      message: "Profile created successfully",
      data: savedUser,
    });
  })
);

//TO GET ALL USERS
router.get(
  "/getProfiles",
  catchAsync(async (req, res) => {
    const users = await User.find();
    res.json({
      success: true,
      status: 200,
      message: "Profiles found successfully",
      data: users,
    });
  })
);

//TO GET USER BY ID
router.get(
  "/getProfile",
  catchAsync(async (req, res) => {
    let userId;

    if (req.user && req.user.user) {
      userId = req.user.user._id;
    } else if (req.session && req.session.user) {
      userId = req.session.user._id;
    } else {
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });
    }

    const user = await User.findById(userId);

    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });

    res.json({
      success: true,
      status: 200,
      message: "Profile found successfully",
      data: {
        id: user._id,
        email: user.email,
        isAdmin: user.isAdmin,
        profilePicture: user.profilePicture,
        name: user.name,
        authType: user.authType,
      },
    });
  })
);

//SEARCH USER BY EMAIL
router.get(
  "/searchProfile",
  catchAsync(async (req, res) => {
    const emailQuery = req.body.email;
    const user = await User.find({
      email: { $regex: emailQuery, $options: "i" },
    });

    if (user.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
        data: null,
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "Profile found successfully",
      data: {
        id: user._id,
        email: user.email,
        isAdmin: user.isAdmin,
        profilePicture: user.profilePicture,
        name: user.name,
      },
    });
  })
);

// SEARCH USER BY AUTHID
router.get(
  "/searchProfileByAuthId",
  catchAsync(async (req, res) => {
    const authIdQuery = req.user.user.authId;
    const user = await User.find({
      authId: { $regex: authIdQuery, $options: "i" },
    });

    if (user.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
        data: null,
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "Profile found successfully",
      data: {
        id: user._id,
        email: user.email,
        isAdmin: user.isAdmin,
        profilePicture: user.profilePicture,
        name: user.name,
      },
    });
  })
);

//UPDATE A USER -------- HOW TO PASS ID BY ADMIN??? TO CHANGE ANOTHER USERS PROFILE
// router.put(
//   "/updateProfile",
//   catchAsync(async (req, res) => {
//     const { ...data } = req.body;

//     const { error } = joiSchema.validate(data, { abortEarly: false });
//     if (error) {
//       const errorMessage = error.details.map((err) => err.message).join(", ");
//       return res.status(400).json({ success: false, message: errorMessage });
//     }

//     const {
//       username,
//       name,
//       email,
//       password,
//       authId,
//       profilePicture,
//       collegename,
//       branchname,
//       year,
//       isAdmin,
//     } = data;

//     const user = await User.findById(req.user.user._id);
//     if (!user)
//       return res.json({
//         success: false,
//         status: 404,
//         message: "User not found",
//       });

//     // Check if username or email is already taken by another user
//     const existingUser = await User.findOne({
//       $or: [{ username }, { email }],
//       _id: { $ne: id }, // Exclude the current user being updated
//     });
//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: "Username or email is already taken.",
//       });
//     }

//     user.username = username;
//     user.name = name;
//     user.email = email;
//     if (password) {
//       const salt = await bcrypt.genSalt(10);
//       user.password = await bcrypt.hash(password, salt);
//     }
//     user.authId = authId;
//     user.profilePicture = profilePicture;
//     user.collegename = collegename;
//     user.branchname = branchname;
//     user.year = year;
//     user.isAdmin = isAdmin;

//     const updateUser = await user.save();
//     res.json({
//       success: true,
//       status: 200,
//       message: "Profile updated successfully",
//       data: updateUser,
//     });
//   })
// );
router.put(
  "/updateProfile",
  catchAsync(async (req, res) => {
    const name = req.body.name;

    const user = await User.findById(req.user.user._id);
    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });

    user.name = name;

    const updateUser = await user.save();
    res.json({
      success: true,
      status: 200,
      message: "Profile updated successfully",
      data: updateUser,
    });
  })
);

//TO DELETE A USER
router.delete(
  "/deleteProfile",
  catchAsync(async (req, res, next) => {
    let user = null;
    if (req.user && req.user.user)
      user = await User.findById(req.user.user._id);
    else user = await User.findById(req.session.user);

    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });

    const deletedUser = new DeletedUser({
      username: user.username,
      name: user.name,
      email: user.email,
      password: user.password,
      authId: user.authId,
      authType: user.authType,
      profilePicture: user.profilePicture,
      collegename: user.collegename,
      branchname: user.branchname,
      year: user.year,
      isAdmin: user.isAdmin,
    });

    await deletedUser.save();
    // await incrementDeletedUserCount();
    //console.log("reached after saving deleted user");
    let authType;
    if (req.user && req.user.user) {
      if (req.user.user.authType === "google") authType = "google";
      else if (req.user.user.authType === "github") authType = "github";
    } else if (
      req.session &&
      req.session.user &&
      req.session.user.authType === "linkedin"
    ) {
      authType = "linkedin";
    }
    if (authType === "google") {
      //console.log("google");
      if (req.user.user && req.user.accessToken) {
        //console.log("reached inside google api");
        const token = req.user.accessToken;
        fetch(`https://oauth2.googleapis.com/revoke?token=${token}`, {
          method: "POST",
          headers: {
            "Content-type": "application/x-www-form-urlencoded",
          },
        })
          .then((response) => response.json())
          // .then((data) => {
          //   console.log("Token revoked:", data);
          // })
          .catch((err) => {
            console.error("Error revoking token:", err);
          });
      }
    } else if (authType === "github") {
      if (req.user.accessToken) {
        fetch(
          `https://api.github.com/applications/${process.env.GITHUB_CLIENT_ID}/token`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Basic ${Buffer.from(
                `${process.env.GITHUB_CLIENT_ID}:${process.env.GITHUB_CLIENT_SECRET}`
              ).toString("base64")}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              access_token: req.user.accessToken,
            }),
          }
        )
          .then((response) => {
            if (response.status === 204) {
              console.log("GitHub token revoked successfully");
            } else {
              console.error(
                "Error revoking GitHub token:",
                response.statusText
              );
            }
          })
          .catch((err) => {
            console.error("Error revoking GitHub token:", err);
          });
      }
    } else if (authType === "linkedin") {
      // console.log("Inside linkedin");
      fetch(`https://www.linkedin.com/oauth/v2/revoke`, {
        method: "POST",
        headers: {
          "Content-type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${req.session.accessToken}`,
        },
        body: new URLSearchParams({
          token: req.session.accessToken,
          client_id: process.env.LINKEDIN_CLIENT_ID,
          client_secret: process.env.LINKEDIN_CLIENT_SECRET,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("LinkedIn token revoked:", data);
        })
        .catch((err) => {
          console.error("Error revoking LinkedIn token:", err);
        });
    }

    // console.log(req.user.user);
    if (req.user && req.user.user) {
      await User.findByIdAndDelete(req.user.user._id);
      // await decrementUserCount();
    } else if (req.session && req.session.user) {
      await User.findByIdAndDelete(req.session.user._id);
      // await decrementUserCount();
    }

    req.logout((err) => {
      if (err) {
        return next(err);
      }
      req.session.destroy((error) => {
        if (error) {
          return next(error);
        }

        res.clearCookie("connect.sid");

        res.json({
          success: true,
          status: 200,
          message: "Logged out successfully",
          data: null,
        });
      });
    });
  })
);

module.exports = router;
