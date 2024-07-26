const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GithubStrategy = require("passport-github2").Strategy;
const LinkedinStrategy = require("passport-linkedin-oauth2").Strategy;
const User = require("../models/user.js");
const DeletedUser = require("../models/deletedUser.js");
const passport = require("passport");
// const {
//   incrementUserCount,
//   decrementDeletedUserCount,
// } = require("../utils/counts.js");
require("dotenv").config();

passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: "Incorrect email" });

        const passMatch = await user.isValidPassword(password);
        if (!passMatch)
          return done(null, false, { message: "Incorrect password" });

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await User.findOne({ authId: profile.id });
        if (user) {
          return done(null, { user, accessToken });
        } else {
          const repeatedUser = await DeletedUser.findOne({
            authId: profile.id,
          });
          if (repeatedUser) {
            await DeletedUser.findOneAndDelete({
              authId: profile.id,
            });
            // await decrementDeletedUserCount();
          }
          const user = new User({
            authId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            profilePicture: profile.photos[0].value,
            authType: "google",
          });
          await user.save();
          // await incrementUserCount();
          return done(null, { user, accessToken });
        }
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.use(
  new GithubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: process.env.GITHUB_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // console.log(profile);
        // done(null, profile);
        const user = await User.findOne({ authId: profile.id });
        if (user) {
          //user.token = accessToken;
          return done(null, { user, accessToken });
        } else {
          const repeatedUser = await DeletedUser.findOne({
            authId: profile.id,
          });
          if (repeatedUser) {
            await DeletedUser.findOneAndDelete({
              authId: profile.id,
            });
            // await decrementDeletedUserCount();
          }

          const user = new User({
            authId: profile.id,
            name: profile.displayName,
            email: profile.emails ? profile.emails[0].value : "",
            profilePicture: profile.photos[0].value,
            username: profile.username,
            authType: "github",
          });
          await user.save();
          // await incrementUserCount();
          // newUser.token = accessToken;
          //req.session.token = accessToken;
          return done(null, { user, accessToken });
        }
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.use(
  new LinkedinStrategy(
    {
      clientID: process.env.LINKEDIN_CLIENT_ID,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
      callbackURL: process.env.LINKEDIN_REDIRECT_URI_FOR_PASS,
      scope: ["openid", "profile", "w_member_social", "email"],
      state: true,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // console.log(profile);
        return done(null, { profile, accessToken });
        // const user = await User.findOne({ email: profile.emails[0].value });

        // if (user) {
        //   return done(null, user);
        // } else {
        //   const newUser = new User({
        //     name: `${
        //       profile.firstName.localized[
        //         profile.firstName.preferredLocale.language +
        //           "_" +
        //           profile.firstName.preferredLocale.country
        //       ]
        //     } ${
        //       profile.lastName.localized[
        //         profile.lastName.preferredLocale.language +
        //           "_" +
        //           profile.lastName.preferredLocale.country
        //       ]
        //     }`, //name to be checked during verification
        //     email: profile.emails[0].value,
        //     profilePicture: profile.photos[0].value,
        //   });
        //   await newUser.save();
        //   return done(null, newUser);
        //}
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  try {
    done(null, user);
  } catch (error) {
    done(error);
  }
});

module.exports = passport;
