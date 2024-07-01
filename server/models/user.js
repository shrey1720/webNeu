<<<<<<< HEAD
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userSchema = new mongoose.Schema({
  authId : {
    type : String,
  },
  username: {
    type: String,
    maxlength: 20,
    minlength: 5,
=======
require("./resources.js")
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    minlength: 5,
    maxlength: 20,
>>>>>>> events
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
    unique: true,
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
    default: "../images/defaultProfilePic.png",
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
<<<<<<< HEAD
=======
  favouriteResources: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Resources" },
  ],
>>>>>>> events
});

userSchema.methods.isValidPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
