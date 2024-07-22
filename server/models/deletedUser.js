const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const deletedUserSchema = new Schema({
  username: String,
  name: String,
  email: String,
  password: String,
  authId: String,
  authType: String,
  profilePicture: String,
  collegename: String,
  branchname: String,
  year: Number,
  isAdmin: Boolean,
  deletedAt: { type: Date, default: Date.now },
});


module.exports = mongoose.model("DeletedUser", deletedUserSchema);