const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const loggedIn = require("../middleware/loggedIn");
const catchAsync = require("./catchAsync");

router.use(loggedIn);

const newsLetterSchema = new mongoose.Schema({
  userId: {
    type: String,
  },
  email: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const Newsletter = mongoose.model("Newsletter", newsLetterSchema);

router.post(
  "/newsletter",
  catchAsync(async (req, res) => {
    const userId = req.user.userId;
    const email = req.body.email;

    if (!email) {
      return res.json({
        success: false,
        status: 400,
        message: "Email is required",
      });
    }

    let newsletterEntry = await Newsletter.findOne({ userId, email });

    if (newsletterEntry) {
      newsletterEntry.isActive = true;
    } else {
      newsletterEntry = new Newsletter({ userId, email });
    }

    await newsletterEntry.save();

    res.json({
      success: true,
      message: "Newsletter entry created successfully",
      data: newsletterEntry,
    });
  })
);

router.put(
  "/updatenewsletter",
  catchAsync(async (req, res) => {
    const userId = req.user.id;

    const newsletterEntry = await Newsletter.findOne({ userId });
    if (!newsletterEntry) {
      return res.json({
        success: false,
        status: 400,
        message: "Newsletter entry not found",
      });
    }

    newsletterEntry.isActive = false;
    await newsletterEntry.save();

    res.json({
      success: true,
      message: "Newsletter entry deactivated successfully",
      data: newsletterEntry,
    });
  })
);

module.exports = router;
