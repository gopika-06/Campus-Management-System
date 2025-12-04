const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");

// Create a new leave request
router.post("/", async (req, res) => {
  try {
    const leave = new Leave(req.body);
    await leave.save();
    res.status(201).json(leave);
  } catch (error) {
    res.status(500).json({ message: "Failed to create leave request", error });
  }
});

// Get all leave requests
router.get("/", async (req, res) => {
  try {
    const leaves = await Leave.find();
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch leaves", error });
  }
});

// Get leave requests by roll number (student-specific)
router.get("/:rollNo", async (req, res) => {
  try {
    const leaves = await Leave.find({ rollNo: req.params.rollNo });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch student leaves", error });
  }
});

// Update leave status (Approve/Reject)
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }
    res.json(leave);
  } catch (error) {
    res.status(500).json({ message: "Failed to update leave status", error });
  }
});

module.exports = router;
