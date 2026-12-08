import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { chatModel } from "./chat_model.js";

dotenv.config();
const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://127.0.0.1:5500",
  }),
);

app.post("/api/auth", (req, res) => {
  const { name, password } = req.body;
  let userPassword = Number(password);
  let storePassword = Number(process.env.STORE_PASSWORD);

  if (userPassword !== storePassword) {
    return res.status(401).json({
      success: false,
      mess: "Unauthorized Incorrect password",
    });
  }

  let num = Math.floor(Math.random() * 999999999);
  let ID = name + num;

  res.status(200).json({
    userID: ID,
    success: true,
    mess: "Password is correct",
  });
});

app.get("/api/chats", async (req, res) => {
  try {
    const data = await chatModel.find();
    res.status(200).json({ data, success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

export default app;
