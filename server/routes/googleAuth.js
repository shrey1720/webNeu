const express = require("express");
const router = express.Router();
const passport = require("passport");
const loggedIn = require("../middleware/loggedIn.js");

router.get(
  "/register",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/register/callback",
  passport.authenticate("google", {
    session: true,
    failureRedirect: `${process.env.CLIENT_URL}/auth/login`
  }),
  (req, res) => {
    // const { email, name, profilePicture, _id, isAdmin, authId } =
      // req.user.user;

    if (req.user.user) {
      res.redirect(`${process.env.CLIENT_URL}`);
      // return res.json({
      //   success: true,
      //   status: 200,
      //   message: "User registered successfully",
      //   data: { _id, email, profilePicture, name, isAdmin, authId },
      // });
    }else{
      res.redirect(`${process.env.CLIENT_URL}/auth/login`);
    }
  }
);

router.post("/logout", loggedIn, (req, res, next) => {
  // console.log(req.session);
  if (req.user && req.user.accessToken) {
    const token = req.user.accessToken;
    fetch(`https://oauth2.googleapis.com/revoke?token=${token}`, {
      method: "POST",
      headers: {
        "Content-type": "application/x-www-form-urlencoded",
      },
    })
      .then((response) => response.json())
      .then((data) => {
         console.log("Token revoked:", data);
      })
      .catch((err) => {
        console.error("Error revoking token:", err);
      });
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
});

module.exports = router;
