import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  message: String,
  userID: String,
  time: String,
});

export const chatModel = mongoose.model("chat", chatSchema);
