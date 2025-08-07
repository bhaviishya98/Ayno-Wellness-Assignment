import mongoose from "mongoose";

const journalEntrySchema = new mongoose.Schema({
  userId: String,
  date: Date,
  mood: String,
  note: String,
});

const JournalEntry = mongoose.model("JournalEntry", journalEntrySchema);
export default JournalEntry;
