const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: String,
  department: String,
  year: String,
  grades: Object,
  attendance: [
    {
      courseName: String,
      date: String,
      status: String
    }
  ]
});

module.exports = mongoose.model("Student", studentSchema);
