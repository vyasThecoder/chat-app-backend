import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./db.js";
import server from "./src/resive_chat_socketIo.js";

async function startServer() {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, "0.0.0.0", () => {
      console.log("Server running on port", PORT);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

startServer();
