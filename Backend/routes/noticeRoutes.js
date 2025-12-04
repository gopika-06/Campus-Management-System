import express from "express";
import Notice from "../models/Notice.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const notices = await Notice.find().sort({ _id: -1 });
  res.json(notices);
});

router.post("/", async (req, res) => {
  const newNotice = new Notice(req.body);
  await newNotice.save();
  res.status(201).json(newNotice);
});

router.delete("/:id", async (req, res) => {
  await Notice.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

export default router;
