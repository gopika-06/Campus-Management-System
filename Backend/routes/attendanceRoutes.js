const express = require('express');
const router = express.Router();
const { markAttendance, getAttendanceByStudent } = require('../controllers/attendanceController');

router.post('/mark', markAttendance);
router.get('/:studentName', getAttendanceByStudent);

module.exports = router;
