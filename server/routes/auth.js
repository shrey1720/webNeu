const express = require("express");
const router = express.Router();
const catchAsync = require("../utils/catchAsync.js");
const User = require("../models/user.js");
const bcrypt = require("bcrypt");
const loggedIn = require("../middleware/loggedIn.js");
const passport = require("passport");

router.post(
  "/register",
  catchAsync(async (req, res) => {
    const { email, password } = req.body;

    const userRepeated = await User.findOne({ email });
    if (userRepeated)
      return res.json({
        success: false,
        status: 400,
        message: "User with the given email already exists",
        data: null,
      });

    const salt = await bcrypt.genSalt(10);
    const user = new User({
      email,
      password: await bcrypt.hash(password, salt),
    });
    await user.save();

    req.logIn(user, (error) => {
      if (error) return next(error);
      res.json({
        success: true,
        status: 200,
        message: "User registered successfully",
        data: { id: user._id, email: user.email, isAdmin: user.isAdmin },
      });
      //redirect remaining
    });
  })
);

router.post("/login", passport.authenticate("local"), (req, res) => {
  const { _id, email, isAdmin } = req.user;

  return res.json({
    success: true,
    status: 200,
    message: "Logged in successfully",
    data: { _id, email, isAdmin },
  });
}); //immediately call this function because it returns a middleware function so if the function is not executed the function to authenticate will not work so need to invoke the function to ensure the running of authenticate

router.post("/logout", loggedIn, (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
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
});

module.exports = router;
