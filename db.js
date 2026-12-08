import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected successfully...");
  } catch (err) {
    console.log("db not connected err", err);
  }
}
