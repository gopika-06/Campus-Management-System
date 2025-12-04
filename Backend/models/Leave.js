// models/Leave.js
const mongoose = require('mongoose');
const LeaveSchema = new mongoose.Schema({
  name: String,
  rollNo: String,
  reason: String,
  days: Number,
  startDate: String,
  endDate: String,
  status: { type: String, default: "Pending" }
});
module.exports = mongoose.model("Leave", LeaveSchema);
