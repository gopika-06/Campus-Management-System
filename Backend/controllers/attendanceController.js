const Attendance = require('../models/Attendance');

exports.markAttendance = async (req, res) => {
  try {
    const record = new Attendance(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAttendanceByStudent = async (req, res) => {
  try {
    const { studentName } = req.params;
    const records = await Attendance.find({ studentName });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
