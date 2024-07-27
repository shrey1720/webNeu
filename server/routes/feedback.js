const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Feedback = require("../models/feedback");
const catchAsync = require("../utils/catchAsync");
const loggedIn = require("../middleware/loggedIn");
const isAdmin = require("../middleware/isAdmin");

router.use(loggedIn);

router.get(
  "/getFeedbacks",
  isAdmin,
  catchAsync(async (req, res) => {
    try {
      const allFeedback = await Feedback.find({}).sort({ createdAt: -1 });
      res.json({
        success: true,
        status: 200,
        message: "data found successfully...",
        data: allFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Internal server error... ",
      });
    }
  })
);

router.get(
  "/getFeedbacksByEvent/:eventId",
  isAdmin,
  catchAsync(async (req, res) => {
    try {
      const eventFeedback = await Feedback.find({ event: req.params.eventId });
      if (eventFeedback === 0) {
        return res.json({
          success: false,
          status: 404,
          message: "data not found.. ",
        });
      }
      res.json({
        success: true,
        status: 200,
        message: "data found successfully...",
        data: eventFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Internal server error... ",
      });
    }
  })
);

router.get("/getFeedbackByYearAndEvent", isAdmin, async (req, res) => {
  try {
    const { year, event } = req.query;

    if (!year || !event) {
      return res.json({
        success: false,
        status: 404,
        message: "Year and event are required query parameters",
      });
    }

    const FeedbackByYearAndEvent = await Feedback.find({
      year: parseInt(year),
      event: event,
    });

    if (FeedbackByYearAndEvent.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "No feedback found for the specified year and event...",
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "data found successfully...",
      data: FeedbackByYearAndEvent,
    });
  } catch (error) {
    res.json({
      success: false,
      status: 500,
      error: "Internal server error... ",
    });
  }
});

router.get("/getFeedbackByBranchAndEvent", isAdmin, async (req, res) => {
  try {
    const { branch, event } = req.query;

    if (!branch || !event) {
      return res.json({
        success: false,
        status: 404,
        message: "Branch and event are required query parameters",
      });
    }

    const FeedbackByBranchAndEvent = await Feedback.find({
      branch: branch,
      event: event,
    });

    if (FeedbackByBranchAndEvent.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "No feedback found for the specified branch and event...",
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "data found successfully...",
      data: FeedbackByBranchAndEvent,
    });
  } catch (error) {
    res.json({
      success: false,
      status: 500,
      error: "Internal server error... ",
    });
  }
});

router.get(
  "/getFeedbackId/:id",
  isAdmin,
  catchAsync(async (req, res) => {
    try {
      const IdFeedback = await Feedback.findById(req.params.id);

      if (!IdFeedback)
        return res.json({
          success: false,
          status: 404,
          message: "user not found... ",
        });
      res.json({
        success: true,
        status: 200,
        message: "user data found successfully...",
        data: IdFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Internal server error... ",
      });
    }
  })
);

router.get(
  "/getFeedbacksByYear/:year",
  isAdmin,
  catchAsync(async (req, res) => {
    try {
      const yearFeedback = await Feedback.find({ year: req.params.year });

      if (yearFeedback.length === 0)
        return res.json({
          success: false,
          status: 404,
          message: "data not found... ",
        });
      res.json({
        success: true,
        status: 200,
        message: "data found successfully...",
        data: yearFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Internal server error... ",
      });
    }
  })
);

router.get(
  "/getFeedbacksByBranch/:branch",
  isAdmin,
  catchAsync(async (req, res) => {
    try {
      const branchFeedback = await Feedback.find({ branch: req.params.branch });

      if (branchFeedback.length === 0)
        return res.json({
          success: false,
          status: 404,
          message: "data not found... ",
        });
      res.json({
        success: true,
        status: 200,
        message: "data found successfully...",
        data: branchFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Internal server error... ",
      });
    }
  })
);

router.post(
  "/createFeedback",
  catchAsync(async (req, res) => {
    try {
      const { fullName, email, branch, suggestion, review ,event} = req.body;

      const newFeedback = new Feedback({
        fullName,
        email,
        branch,
        event,
        suggestion,
        review,
      });

      const savedFeedback = await newFeedback.save();

      res.json({
        success: true,
        status: 201,
        message: "Feedback created successfully...",
        data: savedFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Failed to create feedback ... ",
      });
    }
  })
);

router.put(
  "/updateFeedback/:id",
  catchAsync(async (req, res) => {
    try {
      const id = req.params.id;
      const { fullName, email, year, branch, event, suggestion, review } =
        req.body;

      const feedback = await Feedback.findById(id);

      if (!feedback) {
        return res.json({
          success: false,
          status: 404,
          error: "Feedback not found... ",
        });
      }

      // Update only the fields that are present in the request body
      if (fullName !== undefined) feedback.fullName = fullName;
      if (email !== undefined) feedback.email = email;
      if (year !== undefined) feedback.year = year;
      if (branch !== undefined) feedback.branch = branch;
      if (event !== undefined) feedback.event = event;
      if (suggestion !== undefined) feedback.suggestion = suggestion;
      if (review !== undefined) feedback.review = review;

      const validationError = feedback.validateSync();
      if (validationError) {
        return res.status(400).json({ error: validationError.message });
      }

      const updatedFeedback = await feedback.save();

      res.json({
        success: true,
        status: 200,
        message: "Feedback updated successfully... ",
        data: updatedFeedback,
      });
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        error: "Failed to update feedback ... ",
      });
    }
  })
);

router.delete(
  "/deleteFeedback/:id",
  isAdmin,
  catchAsync(async (req, res) => {
    try {
      const feedback = await Feedback.findByIdAndDelete(req.params.id);

      if (!feedback) {
        return res.json({
          success: false,
          status: 404,
          error: "Feedback not found... ",
        });
      }

      res.json({
        success: true,
        status: 200,
        error: "Feedback deleted successfully... ",
      });
    } catch (err) {
      res.json({
        success: false,
        status: 500,
        error: "Failed to dalete feedback ... ",
      });
    }
  })
);

module.exports = router;
