const { Module } = require("module");
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    profile_photo: {
      type: String,
      required: true,
      unique: true,
    },

    profile_photo_name: { type: String },

    fullname: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      //required: true,
      lowercase: true,
      trim: true,
    },

    // contact_number: {
    //   type: Number,
    //   //require: true,
    //   trim: true,
    // },

    job_role: {
      type: String,
      required: true,
      trim: true,
    },

    position: {
      type: String,
      required: true,
      trim: true,
    },

    // year: {
    //   type: String,
    //   //required: true,
    //   trim: true,
    // },

    // branch: {
    //   type: String,
    //   //required: true,
    //   trim: true,
    // },

    linkedinLink: {
      type: String,
      required: true,
      unique: true,
    },

    githubLink: {
      type: String,
      required: true,
      unique: true,
    },

    cratedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const teamMemberSchema = mongoose.model("Team", teamSchema);

module.exports = teamMemberSchema;
