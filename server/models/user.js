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
    //required: true,
    unique: true,
  },
  password: {
    type: String,
    minlength: 8,
    //maxlength: 10,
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
  profilePicture: {
    type: String,
  },
});

userSchema.methods.isValidPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
