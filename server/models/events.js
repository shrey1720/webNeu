const mongoose = require("mongoose");
require("./users.js");

const Events = mongoose.model(
 "Events",
 new mongoose.Schema({
   title: { type: String, required: true },
   description: { type: String },
   date: { type: Date, required: true },
   attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
   type: {
     type: String,
     enum: ["previous", "current", "upcoming"],
     required: true,
   },
 })
);


module.exports = Events;