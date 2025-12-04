const Grade = require('../models/Grade');

exports.submitGrade = async (req, res) => {
  try {
    const grade = new Grade(req.body);
    await grade.save();
    res.status(201).json(grade);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getGradesByStudent = async (req, res) => {
  try {
    const { studentName } = req.params;
    const grades = await Grade.find({ studentName });
    res.json(grades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
