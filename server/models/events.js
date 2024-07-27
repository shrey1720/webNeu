const mongoose = require("mongoose");
require("./user.js");

const Events = mongoose.model(
  "Events",
  new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    date: { type: Date, required: true },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    registrationLink : { type: String, required: true },
    thumbnail: { type: String, required: true },
    thumbnailFileName: { type: String },
    type: {
      type: String,
      enum: ["previous", "current", "upcoming"],
      //required: true,
    },
     createdAt: {
      type: Date,
      default: Date.now,
    },
  })
);

module.exports = Events;
