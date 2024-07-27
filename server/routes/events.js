const express = require("express");
const router = express.Router();
const { initializeApp } = require("firebase/app");
const { firebaseConfig } = require("../config/firebase.config");
const loggedIn = require("../middleware/loggedIn");
const isAdmin = require("../middleware/isAdmin");

// router.use(loggedIn);

const {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} = require("firebase/storage");
const multer = require("multer");
const catchAsync = require("../utils/catchAsync.js");
const Resources = require("../models/resources.js");
const Users = require("../models/user.js");
const Events = require("../models/events.js");
const Joi = require("joi");

initializeApp(firebaseConfig);
const storage = getStorage();
const upload = multer({ storage: multer.memoryStorage() });

router.get(
  "/getEvents",
  catchAsync(async (req, res) => {
    if (!req.body.id) {
      const events = await Events.find().sort({ createdAt: -1 });
      res.json({
        success: true,
        status: 200,
        message: "Events retrieved successfully",
        data: events,
      });
    } else {
      const event = await Events.findById(req.body.id);
      if (!event)
        return res.json({
          success: false,
          status: 400,
          message: "Invalid event ID",
          data: null,
        });

      res.json({
        success: true,
        status: 200,
        message: "Event retrieved successfully",
        data: event,
      });
    }
  })
);

router.post(
  "/getEventsByType",
  catchAsync(async (req, res) => {
    const event = await Events.find({ type: req.body.type });
    if (event.length === 0)
      return res.json({
        success: false,
        status: 400,
        message: "Invalid event type",
        data: null,
      });

    res.json({
      success: true,
      status: 200,
      message: "Events retrieved successfully",
      data: event,
    });
  })
);
router.post(
  "/getEventsByDate",
  catchAsync(async (req, res) => {
    const month = req.body.month; // Expected month in numerical format (1-12)

    // Validate the month input
    if (!month || month < 1 || month > 12) {
      return res.json({
        success: false,
        status: 400,
        message: "Invalid month provided",
        data: null,
      });
    }

    // Find events that match the given month regardless of the year
    const events = await Events.find({
      $expr: {
        $eq: [{ $month: "$date" }, month],
      },
    });

    // Check if any events were found
    if (events.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "No events found for the provided month",
        data: null,
      });
    }

    // Respond with the found events
    res.json({
      success: true,
      status: 200,
      message: "Events retrieved successfully",
      data: events,
    });
  })
);

router.post(
  "/getEventAttendees",
  isAdmin,
  catchAsync(async (req, res) => {
    const event = await Events.findById(req.body.id).populate(
      "attendees",
      "email username name"
    );
    if (!event)
      return res.json({
        success: false,
        status: 404,
        message: "No event found",
        data: null,
      });

    const eventAttendees = event.attendees;
    res.json({
      success: true,
      status: 200,
      message: "Event attendees retrieved successfully",
      data: eventAttendees,
    });
  })
);

router.get(
  "/searchEvents",
  catchAsync(async (req, res) => {
    const query = req.query.q;
    const events = await Events.find({
      title: { $regex: query, $options: "i" },
    });
    if (events.length === 0)
      return res.json({
        success: false,
        status: 404,
        message: "No event found with the given input",
        data: null,
      });

    res.json({
      success: true,
      status: 200,
      message: "Events retrieved successfully",
      data: events,
    });
  })
);

router.post(
  "/attendEvent",
  catchAsync(async (req, res) => {
    const event = await Events.findById(req.body.eventId);
    if (!event)
      return res.json({
        success: false,
        status: 400,
        message: "Invalid event ID",
        data: null,
      });

    if (event.attendees.includes(req.body.userId))
      return res.json({
        success: false,
        status: 400,
        message: "User is already attending the event",
        data: null,
      });

    event.attendees.push(req.body.userId);
    await event.save();

    res.json({
      success: true,
      status: 200,
      message: "User added to event attendees successfully",
      data: event,
    });
  })
);

router.post(
  "/unattendEvent",
  catchAsync(async (req, res) => {
    const event = await Events.findById(req.body.eventId);
    if (!event)
      return res.json({
        success: false,
        status: 400,
        message: "Invalid event ID",
        data: null,
      });

    event.attendees.pull(req.body.userId);
    await event.save();

    res.json({
      success: true,
      status: 200,
      message: "User removed from event attendees successfully",
      data: event,
    });
  })
);

router.post(
  "/createEvent",
  loggedIn,isAdmin,
  upload.single("thumbnail"),
  catchAsync(async (req, res) => {
    const types = ["previous", "current", "upcoming"];
    const schema = Joi.object({
      title: Joi.string().required(),
      description: Joi.string(),
      date: Joi.date().required(),
      type: Joi.valid(...types).required(),
      registrationLink : Joi.string().required(),
    });

    const { error } = schema.validate(req.body);
    if (error)
      return res.json({
        success: false,
        status: 400,
        message: error.details[0].message,
        data: null,
      });

    const { title, description, date, type, registrationLink } = req.body;
    const file = req.file;
    if (!file) {
      return res.json({
        success: false,
        status: 400,
        message: "No thumbnail uploaded",
        data: null,
      });
    }

    const fileName = `${Date.now()}_${file.originalname}`;
    const storageRef = ref(storage, `events/${fileName}`);
    const metadata = {
      contentType: file.mimetype,
    };
    const uploadTask = await uploadBytesResumable(
      storageRef,
      file.buffer,
      metadata
    );
    const downloadURL = await getDownloadURL(uploadTask.ref);

    const event = new Events({
      title,
      description,
      date,
      type,
      thumbnail: downloadURL,
      fileName,
      registrationLink
    });

    await event.save();
    res.json({
      success: true,
      status: 200,
      message: "Event created successfully",
      data: event,
    });
  })
);

router.put(
  "/updateEvent",
  loggedIn,isAdmin,
  upload.single("thumbnail"),
  catchAsync(async (req, res) => {
    const { title, description, date, registrationLink } = req.body;

    // Find the existing event
    const event = await Events.findById(req.body.id);
    if (!event) {
      return res.json({
        success: false,
        status: 404,
        message: "Event not found",
        data: null,
      });
    }

    if (req.file) {
      if (event.thumbnailFileName) {
        const desertRef = ref(storage, `events/${event.thumbnailFileName}`);
        await deleteObject(desertRef);
      }

      const file = req.file;
      const fileName = `${Date.now()}_${file.originalname}`;
      const storageRef = ref(storage, `events/${fileName}`);
      const metadata = {
        contentType: file.mimetype,
      };
      const uploadTask = await uploadBytesResumable(
        storageRef,
        file.buffer,
        metadata
      );
      const downloadURL = await getDownloadURL(uploadTask.ref);

      event.thumbnail = downloadURL;
      event.thumbnailFileName = fileName;
    }

    event.title = title;
    event.description = description;
    event.date = date;
    event.registrationLink = registrationLink;

    await event.save();

    res.json({
      success: true,
      status: 200,
      message: "Event updated successfully",
      data: event,
    });
  })
);

router.delete(
  "/deleteEvents",
  loggedIn,isAdmin,
  catchAsync(async (req, res) => {
    // Find the event by ID
    const event = await Events.findById(req.body.id);
    if (!event) {
      return res.json({
        success: false,
        status: 404,
        message: "Event not found",
        data: null,
      });
    }

    if (event.thumbnailFileName) {
      const desertRef = ref(storage, `events/${event.thumbnailFileName}`);
      try {
        await deleteObject(desertRef);
      } catch (error) {
        return res.json({
          success: false,
          status: 500,
          message: "Error deleting thumbnail from Firebase",
          data: null,
        });
      }
    }

    const deletedEvent = await Events.findByIdAndDelete(req.body.id);

    res.json({
      success: true,
      status: 200,
      message: "Event deleted successfully",
      data: deletedEvent,
    });
  })
);

module.exports = router;
