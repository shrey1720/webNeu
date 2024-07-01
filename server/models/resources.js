const mongoose = require("mongoose");

const Resources = mongoose.model(
  "Resources",
  new mongoose.Schema(
    {
      fileName: { type: String, required: true },
      title: { type: String, required: true },
      link: { type: String, required: true },
      category: {
        type: String,
        required: true,
        enum: ["text", "pdf", "word", "image", "video", "other"],
      },
      description: { type: String },
    },
    { timestamps: true }
  )
);

module.exports = Resources;
