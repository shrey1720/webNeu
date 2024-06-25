const express = require("express");
const router = express.Router();
const User = require("../models/user");
const catchAsync = require("../utils/catchAsync");
const bcrypt = require("bcrypt");

//TO CREATE NEW USER
router.post(
  "/createProfile",
  catchAsync(async (req, res) => {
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

    const newUser = new User({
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
    });
    if (password) {
      const salt = await bcrypt.genSalt(10);
      newUser.password = await bcrypt.hash(password, salt);
    }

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
    } = req.body;

    const user = await User.findById(req.body.id);
    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });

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
