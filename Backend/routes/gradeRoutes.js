const express = require('express');
const router = express.Router();
const { submitGrade, getGradesByStudent } = require('../controllers/gradeController');

router.post('/submit', submitGrade);
router.get('/:studentName', getGradesByStudent);

module.exports = router;
