require("./resources.js");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      minlength: 5,
      maxlength: 20,
      trim: true,
    },
    name: {
      type: String,
      maxlength: 35,
      minlength: 2,
      trim: true,
    },
    email: {
      type: String,
      // unique: true,
    },
    password: {
      type: String,
      minlength: 8,
    },
    authId: {
      type: String,
    },
    profilePicture: {
      type: String,
      default:
        "https://firebasestorage.googleapis.com/v0/b/neuralize-app.appspot.com/o/teams%2FdefaultProfilePic.png?alt=media&token=de0c5591-ff7d-4b3b-888a-bf69473b18b3",
    },
    collegename: {
      type: String,
    },
    branchname: {
      type: String,
    },
    year: {
      type: String,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    authType: {
      type: String,
    },
    favouriteResources: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Resources" },
    ],
  },
  { timestamps: true }
);

userSchema.methods.isValidPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
