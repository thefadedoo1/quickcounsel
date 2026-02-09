const router = require("express").Router();
const Appointment = require("../models/Appointment");

// Create appointment
router.post("/", async (req, res) => {
  const appointment = await Appointment.create(req.body);
  res.json(appointment);
});

// Get by user
router.get("/user/:id", async (req, res) => {
  const data = await Appointment.find({ userId: req.params.id });
  res.json(data);
});

module.exports = router;
