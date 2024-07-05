const express = require("express");
const router = express.Router();
const passport = require("passport");
const loggedIn = require("../middleware/loggedIn.js");
const catchAsync = require("../utils/catchAsync.js");
const axios = require('axios');

const User = require('../models/user.js');

router.get(
  "/register",
  passport.authenticate("linkedin")
);

/*router.get(
  "/register/callback",
  passport.authenticate("linkedin", {
    failureRedirect: "/sjsshs",
    successRedirect: "/",
  }),
  (req, res) => {
    console.log(req.user);
    // const { email, name, profilePicture, _id } = req.user;
    // if (req.user) {
    //   return res.json({
    //     success: true,
    //     status: 200,
    //     message: "User registered successfully",
    //     data: { _id, email, profilePicture, name },
    //   });
    // }
  }
);*/

router.get("/register/callback",
 catchAsync(async (req, res) => {
  //here we get this code from passport linkedin strategy.
   const code = req.query.code;
 
   const redirect_uri = "http://localhost:3000/auth/api/v1/linkedin/register/callback";
   let access_token;

   //step 2 : access token retrieval
   const access_token_url = `https://www.linkedin.com/oauth/v2/accessToken?grant_type=authorization_code&code=${code}&redirect_uri=${redirect_uri}&client_id=${process.env.LINKEDIN_CLIENT_ID}&client_secret=${process.env.LINKEDIN_CLIENT_SECRET}`;
   const res_token = await axios
    .post(access_token_url)
    .then((res) => {
     access_token = res.data.access_token;
    })
    .catch((err) => {
     console.log(err);
    });
 
   // step 3: Fetching User Data
   const user_info_url = `https://api.linkedin.com/v2/userinfo`;
   if (access_token) {
    const res_user_info = await axios
     .get(user_info_url, {
      headers: {
       Authorization: `Bearer ${access_token}`,
      },
     })
     .then((response) => {
      user_info = response.data;
      // res.send(res.data);
     })
     .catch((err) => {
      console.log("ERROR: ", err);
      return res.json({
        success : false,
        status : 500,
        message : "Registration Unseccessful",
        data : null
      });
     });
   } else {
    console.log("access_token not found");
    return res.json({
      success : false,
      status : 500,
      message : "Registration Unseccessful",
      data : null
    });
   }
   
   //step 4: Storing User Data
   if (user_info) {
    //create user
    const foundUser = await User.findOne({email : user_info.email});
    if(!foundUser){
      const newUser = new User({
        authId : user_info.sub,
        name : user_info.given_name + " " + user_info.family_name,
        email : user_info.email,
        profilePicture : user_info.picture
      });

      const savedUser = await newUser.save();
      req.user = savedUser;
    }else{
      req.user = foundUser;
    }

    //session handling
    req.session.user_id = req.user._id; 
       
      } else {
        return res.json({
          success : false,
          status : 500,
          message : "Registration Unseccessful",
          data : null
        });
      }

    //step 5: this will redirect user to home page after successful login/authentication
     res.redirect("/");
     
  }));
 
    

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
