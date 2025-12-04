const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: String,
  designation: String,
  contact: String,
  email: String,
  department: String,
});

module.exports = mongoose.model("Faculty", facultySchema);