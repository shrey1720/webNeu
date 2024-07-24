const express = require("express");
const router = express.Router();
const catchAsync = require("../utils/catchAsync.js");
const User = require("../models/user.js");
const bcrypt = require("bcrypt");
const loggedIn = require("../middleware/loggedIn.js");
const DeletedUser = require("../models/deletedUser.js");
// const { incrementUserCount } = require("../utils/counts.js");
const passport = require("passport");
const Joi = require("joi");

router.post(
  "/register",
  catchAsync(async (req, res) => {
    const schema = Joi.object({
      email: Joi.string()
        .email({ tlds: { allow: false } })
        .required(),
      password: Joi.string()
        .min(8)
        .pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/
        )
        .required()
        .messages({
          "string.pattern.base":
            "Password must contain at least one lowercase letter, one uppercase letter, one numeric digit, and one special character.",
        }),
    });

    const { error } = schema.validate(req.body);
    if (error)
      return res.json({
        status: 400,
        success: false,
        message: error.details[0].message,
      });

    const { email, password } = req.body;

    const userRepeated = await User.findOne({ email });
    if (userRepeated)
      return res.json({
        success: false,
        status: 400,
        message: "User with the given email already exists",
        data: null,
      });

    const repeatedUser = await DeletedUser.findOne({
      email,
    });
    if (repeatedUser) {
      await DeletedUser.findOneAndDelete({
        email,
      });
    }

    const salt = await bcrypt.genSalt(10);
    const user = new User({
      email,
      password: await bcrypt.hash(password, salt),
    });
    await user.save();
    // await incrementUserCount();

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
  const { _id, email, isAdmin } = req.user.user;

  return res.json({
    success: true,
    status: 200,
    message: "Logged in successfully",
    data: { _id, email, isAdmin },
  });
});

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
