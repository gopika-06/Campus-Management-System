const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  studentName: String,
  courseName: String,
  grade: String,
  submittedBy: String // Faculty name
});

module.exports = mongoose.model('Grade', gradeSchema);
