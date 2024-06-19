const express = require("express");
const router = express.Router();
const Events = require("../models/events.js");
const catchAsync = require("../utils/catchAsync.js");

router.get(
  "/getEvents",
  catchAsync(async (req, res) => {
    const events = await Events.find();
    res.json({
      success: true,
      status: 200,
      message: "Events retrieved successfully",
      data: events,
    });
  })
);

router.get(
  "/getEvents/:id",
  catchAsync(async (req, res) => {
    const event = await Events.findById(req.params.id);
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
  })
);

router.get(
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
    const date = new Date(req.body.date);
    const event = await Events.find({ date: date });
    if (event.length === 0)
      return res.json({
        success: false,
        status: 404,
        message: "No event at the provided date",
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
  "/getEventAttendees",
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
  "/createEvents",
  catchAsync(async (req, res) => {
    const { title, description, date, type } = req.body;

    const event = new Events({
      title,
      description,
      date,
      type,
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
  catchAsync(async (req, res) => {
    const { title, description, date, type } = req.body;

    const updatedEvent = await Events.findByIdAndUpdate(
      req.body.id,
      { title, description, date, type },
      { new: true }
    );

    if (!updatedEvent) {
      return res.json({
        success: false,
        status: 404,
        message: "Event not found",
        data: null,
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "Event updated successfully",
      data: updatedEvent,
    });
  })
);

router.delete(
  "/deleteEvent",
  catchAsync(async (req, res) => {
    const deletedEvent = await Events.findByIdAndDelete(req.body.id);

    if (!deletedEvent) {
      return res.json({
        success: false,
        status: 404,
        message: "Event not found",
        data: null,
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "Event deleted successfully",
      data: null,
    });
  })
);

module.exports = router;
