const express = require("express");
const router = express.Router();
const Events = require("../models/events.js");
const catchAsync = require("../utils/catchAsync.js")

router.get("/getEvents", catchAsync(async (req, res) => {
  const events = await Events.find();
  res.status(200).send(events);
}));

router.get("/getEvents/:id", catchAsync(async (req, res) => {
  const event = await Events.findById(req.params.id);
  if (!event) return res.status(400).send("Invalid event ID");

  res.status(200).send(event);
}));

router.get("/getEventsByType", catchAsync(async (req, res) => {
  const event = await Events.find({ type: req.body.type });
  if (event.length === 0) return res.status(400).send("Invalid event type");

  res.status(200).send(event);
}));

router.post("/getEventsByDate", catchAsync(async (req, res) => {
  const date = new Date(req.body.date);
  const event = await Events.find({ date: date });
  if (event.length === 0)
    return res.status(404).send("No event at the provided date");

  res.status(200).send(event);
}));

router.post("/getEventAttendees", catchAsync(async (req, res) => {
  const event = await Events.findById(req.body.id).populate(
    "attendees",
    "email username name"
  );
  if (!event) return res.status(404).send("No event at the provided date");

  const eventAttendees = event.attendees;
  res.status(200).send(eventAttendees);
}));

router.get("/searchEvents", catchAsync(async (req, res) => {
  const query = req.query.q;
  const events = await Events.find({ title: { $regex: query, $options: "i" } });
  if (events.length === 0)
    return res.status(404).send("No event found with the given input");

  res.status(200).send(events);
}));

router.post("/attendEvent", catchAsync(async (req, res) => {
  const event = await Events.findById(req.body.eventId);
  if (!event) return res.status(400).send("Invalid event ID");

  if (event.attendees.includes(req.body.userId))
    return res.status(400).send("User is already attending the event");

  event.attendees.push(req.body.userId);
  await event.save();

  res.status(200).send(event);
}));

router.post("/unattendEvent", catchAsync(async (req, res) => {
  const event = await Events.findById(req.body.eventId);
  if (!event) return res.status(400).send("Invalid event ID");

  event.attendees.pull(req.body.userId);
  await event.save();

  res.status(200).send(event);
}));

router.post("/createEvents", catchAsync(async (req, res) => {
  const { title, description, date, type } = req.body;

  const event = new Events({
    title,
    description,
    date,
    type,
  });

  await event.save();
  res.status(200).send(event);
}));

router.put("/updateEvent", catchAsync(async (req, res) => {
  const { title, description, date, type } = req.body;

  const updatedEvent = await Events.findByIdAndUpdate(
    req.body.id,
    { title, description, date, type },
    { new: true }
  );

  if (!updatedEvent) {
    return res.status(404).send("Event not found");
  }

  res.status(200).json(updatedEvent);
}));

router.delete("/deleteEvent", catchAsync(async (req, res) => {
  const deletedEvent = await Events.findByIdAndDelete(req.body.id);

  if (!deletedEvent) {
    return res.status(404).send("Event not found");
  }

  res.status(200).send("Event deleted successfully");
}));

module.exports = router;


