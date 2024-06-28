const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GithubStrategy = require("passport-github2").Strategy;
const LinkedinStrategy = require("passport-linkedin-oauth2").Strategy;
const User = require("../models/user.js");
const passport = require("passport");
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
      callbackURL: "/auth/api/v1/google/register/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await User.findOne({ email: profile.emails[0].value });

        if (user) {
          return done(null, user);
        } else {
          const newUser = new User({
            authId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            profilePicture: profile.photos[0].value,
          });
          await newUser.save();
          return done(null, newUser);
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
      callbackURL: "/auth/api/v1/github/register/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // console.log(profile);
        // done(null, profile);
        const user = await User.findOne({ authId: profile.id });
        if (user) {
          return done(null, user);
        } else {
          const newUser = new User({
            authId: profile.id,
            name: profile.displayName,
            email: profile.emails ? profile.emails[0].value : "",
            profilePicture: profile.photos[0].value,
            username: profile.username,
          });
          await newUser.save();
          return done(null, newUser);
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
      callbackURL: "/auth/api/v1/linkedin/register/callback",
      //scope: ["r_emailaddress", "r_liteprofile"],
      scope: ["openid","profile","w_member_social","email"],
      state: true,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        console.log(profile);
        return done(null, profile);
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
