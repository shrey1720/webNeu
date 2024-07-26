const mongoose = require("mongoose");
const express = require("express");
const router = express.Router();
const loggedIn = require("../middleware/loggedIn");
const catchAsync = require("./catchAsync");
const Joi = require("joi");

router.use(loggedIn);

const newsLetterSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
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

router.get("/getStatus", async (req, res) => {
  try {
    let userId;

    if (req.user && req.user.user) {
      userId = req.user.user._id;
    } else if (req.session && req.session.user) {
      userId = req.session.user._id;
    } else {
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });
    }

    const newsletters = await Newsletter.find({ userId });
    // console.log(newsletters);
    res.json({
      success: true,
      status: 200,
      message: "Status found successfully",
      data: newsletters,
    });
  } catch (error) {
    res.json({
      success: false,
      status: 500,
      message: "Server error",
      data: null,
    });
  }
});

router.post(
  "/newsletter",
  catchAsync(async (req, res) => {
    let userId;
    const schema = Joi.object({
      email: Joi.string()
        .email({ tlds: { allow: ["com", "net", "org", "edu"] } })
        .required(),
    });

    const { error } = schema.validate(req.body);
    if (error)
      return res.json({
        status: 400,
        success: false,
        message: error.details[0].message,
      });

    const email = req.body.email;

    if (req.user && req.user.user) {
      userId = req.user.user._id;
    } else if (req.session && req.session.user) {
      userId = req.session.user._id;
    } else {
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });
    }
    const newsletters = await Newsletter.findOne({ userId });
    if (newsletters) {
      newsletters.email = email;
      newsletters.isActive = true;
      await newsletters.save();
      return res.json({
        success: true,
        status: 200,
        message: "Newsletter email changed successfully",
      });
    }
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
    let userId;

    if (req.user && req.user.user) {
      userId = req.user.user._id;
    } else if (req.session && req.session.user) {
      userId = req.session.user._id;
    } else {
      return res.json({
        success: false,
        status: 404,
        message: "User not found",
      });
    }

    const newsletterEntry = await Newsletter.findOne({ userId });
    if (!newsletterEntry) {
      return res.json({
        success: false,
        status: 400,
        message: "Please subscribe to newsletter first",
      });
    }

    newsletterEntry.isActive = !newsletterEntry.isActive;
    await newsletterEntry.save();

    res.json({
      success: true,
      message: newsletterEntry.isActive
        ? "Newsletter entry activated successfully"
        : "Newsletter entry deactivated successfully",
      data: newsletterEntry,
    });
  })
);

router.get("/getAllEmails", async (req, res) => {
  try {
    const newsletters = await Newsletter.find({ isActive: true });
    const emails = newsletters.map((newsletter) => ({
      userid: newsletter.userId, // ensure the keys are as desired
      email: newsletter.email,
    }));
    res.json({
      success: true,
      status: 200,
      message: "Emails found successfully",
      data: emails,
    });
  } catch (error) {
    res.json({
      success: false,
      status: 500,
      message: "Server error",
      data: null,
    });
  }
});

module.exports = router;
