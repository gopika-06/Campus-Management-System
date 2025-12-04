import express from "express";
import Faculty from "../models/Faculty.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const faculty = await Faculty.find();
  res.json(faculty);
});

router.post("/", async (req, res) => {
  const newFaculty = new Faculty(req.body);
  await newFaculty.save();
  res.status(201).json(newFaculty);
});

router.delete("/:id", async (req, res) => {
  await Faculty.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

export default router;

