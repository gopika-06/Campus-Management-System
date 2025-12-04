const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  courseName: String,
  faculty: String,
  department: String,
  year: String,
});

module.exports = mongoose.model("Course", courseSchema);