import express from "express";
import JournalEntry from "../models/JournalEntry.js";

const router = express.Router();

router.post("/add", async (req, res) => {
    const { userId, date, mood, note } = req.body;
    if (!date && !mood && !note) {
        return res.status(400).json({ message: "All fields are required" });
    }
  const entry = new JournalEntry({ userId, date, mood, note });
  await entry.save();
  res.status(201).json({ message: "Entry added" });
});

router.get("/:userId", async (req, res) => {
  const entries = await JournalEntry.find({ userId: req.params.userId });
  res.json(entries);
});

router.get("/:userId/:mood", async (req, res) => {
  const { userId, mood } = req.params;
  const entries = await JournalEntry.find({ userId, mood });
  res.json(entries);
});

export default router;
