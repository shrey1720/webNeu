const express = require("express");
const router = express.Router();
const passport = require("passport");
const loggedIn = require("../middleware/loggedIn.js");

router.get(
  "/register",
  passport.authenticate("github", { scope: ["user:email"] })
);

router.get(
  "/register/callback",
  passport.authenticate("github",{session : true,successRedirect : '/',failureRedirect:'/register'}),
  (req, res) => {
    //console.log(req.user)
    const { email, name, profilePicture, _id, authId, isAdmin } = req.user;
    if (req.user) {
      return res.json({
        success: true,
        status: 200,
        message: "User registered successfully",
        data: { _id, email, profilePicture, name, authId, isAdmin },
      });
    }
  }
);

router.get("/logout", loggedIn, (req, res, next) => {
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
});

module.exports = router;
