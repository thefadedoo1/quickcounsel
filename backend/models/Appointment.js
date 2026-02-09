const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  expertId: mongoose.Schema.Types.ObjectId,
  date: String,
  time: String,
  roomId: String,
  status: { type: String, default: "scheduled" }
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
