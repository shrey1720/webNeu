const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
  },
  year: {
    type: Number,
    // required: true,
  },
  branch: {
    type: String,
    required: true,
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Events", // Reference the Events model
    // required: true,
  },
  eventName: {
    type: String, // Store the event name
    // required: true,
  },
  suggestion: {
    type: String,
    required: true,
    default: "No",
  },
  review: {
    type: Number,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Pre-save hook to populate event name
feedbackSchema.pre("save", async function (next) {
  if (this.isNew || this.isModified("event")) {
    const event = await mongoose.model("Events").findById(this.event);
    this.eventName = event ? event.title : "Unknown Event";
  }
  next();
});

module.exports = mongoose.model("Feedback", feedbackSchema);
