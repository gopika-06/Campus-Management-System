import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.status(201).json(student);
});

router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});



router.put("/:id/attendance", async (req, res) => {
  const { courseName, status, date } = req.body;

  if (!courseName || !status || !date) {
    return res.status(400).json({ message: "Incomplete attendance data." });
  }

  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Fix if attendance is not an array (e.g., {} or null)
    if (!Array.isArray(student.attendance)) {
      console.warn(`⚠️ Fixing invalid attendance for student ${student.name}`);
      student.attendance = [];
    }

    // Remove any broken entries (null/undefined)
    student.attendance = student.attendance.filter(
      (a) => a && typeof a === 'object' && a.courseName && a.date && a.status
    );

    // Check if attendance for this course+date already exists
    const existing = student.attendance.find(
      (a) => a.courseName === courseName && a.date === date
    );

    if (existing) {
      existing.status = status; // update status
    } else {
      student.attendance.push({ courseName, status, date }); // insert new
    }

    await student.save();
    res.status(200).send("Attendance recorded/updated");
  } catch (err) {
    console.error("❌ Error updating attendance:", err.message, err.stack);
    res.status(500).send("Failed to update attendance");
  }
});


// PUT /api/students/:id/grades
router.put('/:id/grades', async (req, res) => {
  const { courseName, grade } = req.body;

  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    student.grades = {
      ...(student.grades || {}),
      [courseName]: grade
    };

    await student.save();
    res.json(student);
  } catch (err) {
    console.error("Grade update failed:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});


export default router;
