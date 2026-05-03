const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  name: String,
  email: String,
  doctor: String,
  date: String,
  time: String,
  paid: Boolean,
  status: {
    type: String,
    default: "pending"
  }
});

module.exports = mongoose.model("Appointment", AppointmentSchema);