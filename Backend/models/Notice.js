import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: {
    type: String,
    default: () => new Date().toLocaleDateString()
  }
});

export default mongoose.model("Notice", noticeSchema);
