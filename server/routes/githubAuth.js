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
  passport.authenticate("github", {
    session: true,
    // successRedirect: `${process.env.CLIENT_URL}/`,
    // failureRedirect: `${process.env.CLIENT_URL}/auth/login`,
  }),
  (req, res) => {
    //console.log(req.user.user)
    // const { email, name, profilePicture, _id, authId, isAdmin } = req.user.user;
    if (req.user.user) {
      res.redirect(`${process.env.CLIENT_URL}`);
      // return res.json({
      //   success: true,
      //   status: 200,
      //   message: "User registered successfully",
      //   data: { _id, email, profilePicture, name, authId, isAdmin },
      // });
    }else{
      res.redirect(`${process.env.CLIENT_URL}/auth/login`);
    }
  }
);

router.get("/logout", loggedIn, (req, res, next) => {
  //console.log(req.session.token);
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
          console.error("Error revoking GitHub token:", response.statusText);
        }
      })
      .catch((err) => {
        console.error("Error revoking GitHub token:", err);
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
