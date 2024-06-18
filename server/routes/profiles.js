const express = require("express");
const router = express.Router();
const User = require("../models/user");
const catchAsync = require('../utils/catchAsync');
const bcrypt = require('bcrypt');

//POST REQUEST: TO CREATE NEW USER
router.post("/createProfile", catchAsync(async (req, res) => {
  const {
    username,
    name,
    email,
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
  res.status(201).json(savedUser);
}));

//TO GET ALL USERS
router.get("/getProfiles", catchAsync(async (req, res) => {
  const users = await User.find();
  res.send(users);
}));

//TO GET USER BY ID
router.post("/getProfile", catchAsync(async (req, res) => {
  const user = await User.findById(req.body.id);
  if (!user) return res.status(404).send("User not found");
  res.send(user);
}));

//UPDATE A USER
router.put("/updateProfile", catchAsync(async (req, res) => {
  const {
    username,
    name,
    email,
    password,
    collegename,
    branchname,
    year,
    isAdmin,
  } = req.body;

  const user = await User.findById(req.body.id);
  if (!user) return res.status(404).send("User not found");

  user.username = username;
  user.name = name;
  user.email = email;
  if (password) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
  }
  user.collegename = collegename;
  user.branchname = branchname;
  user.year = year;
  user.isAdmin = isAdmin;

  const updateUser = await user.save();
  res.json(updateUser);
}));

//TO DELETE A USER
router.delete("/deleteProfile", catchAsync(async (req, res) => {
  const user = await User.findById(req.body.id);
  if (!user) return res.status(404).send("User not found");

  const deletedUser = await User.findByIdAndDelete(req.body.id);
  res.json(deletedUser);
}));

module.exports = router;
