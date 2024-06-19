const express = require("express");
const router = express.Router();
const passport = require("passport");
const catchAsync = require("../utils/catchAsync.js");
const User = require("../models/user.js");
const bcrypt = require("bcrypt");

router.post(
  "/register",
  catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const salt = await bcrypt.genSalt(10);
    const user = new User({
      email,
      password: await bcrypt.hash(password, salt),
    });
    await user.save();
    res.json({
      success: true,
      status: 200,
      message: "User registered successfully",
      data: user,
    });
    //redirect remaining
  })
);

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.json({
        success: false,
        status: 401,
        message: info.message || "Authentication failed",
        data: null,
      });
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      return res.json({
        success: true,
        status: 200,
        message: "Logged in successfully",
        data: user,
      });
    });
  })(req, res, next); //immediately call this function because it returns a middleware function so if the function is not executed the function to authenticate will not work so need to invoke the function to ensure the running of authenticate
});

module.exports = router;
