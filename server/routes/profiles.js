const express = require("express");
const router = express.Router();
const User = require("../models/user");
const catchAsync = require("../utils/catchAsync");
const bcrypt = require("bcrypt");
const joiSchema = require("../utils/joiSchema");

//TO CREATE NEW USER
router.post(
  "/createProfile",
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
    const user = await User.findById(req.body.id);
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
      data: user,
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
      message: "User found successfully",
      data: user,
    });
  })
);

// SEARCH USER BY AUTHID
router.get(
  "/searchProfileByAuthId",
  catchAsync(async (req, res) => {
    const authIdQuery = req.body.authId;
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
      message: "User found successfully",
      data: user,
    });
  })
);

//UPDATE A USER
router.put(
  "/updateProfile",
  catchAsync(async (req, res) => {
    const {
      id, ...data
    } = req.body;

    const { error } = joiSchema.validate(data, { abortEarly: false });
    if (error) {
      const errorMessage = error.details.map((err) => err.message).join(", ");
      return res.status(400).json({ success: false, message: errorMessage });
    }

    const {
      username,
      name,
      email,
      password,
      authId,
      profilePicture,
      collegename,
      branchname,
      year,
      isAdmin,
    } = data;

    const user = await User.findById(id);
    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });

// Check if username or email is already taken by another user
const existingUser = await User.findOne({
  $or: [{ username }, { email }],
  _id: { $ne: id }, // Exclude the current user being updated
});
if (existingUser) {
  return res.status(400).json({
    success: false,
    message: "Username or email is already taken.",
  });
}

    user.username = username;
    user.name = name;
    user.email = email;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }
    user.authId = authId;
    user.profilePicture = profilePicture;
    user.collegename = collegename;
    user.branchname = branchname;
    user.year = year;
    user.isAdmin = isAdmin;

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
  catchAsync(async (req, res) => {
    const user = await User.findById(req.body.id);
    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });

    const deletedUser = await User.findByIdAndDelete(req.body.id);
    res.json({
      success: true,
      status: 200,
      message: "Profile deleted successfully",
      data: deletedUser,
    });
  })
);

module.exports = router;
