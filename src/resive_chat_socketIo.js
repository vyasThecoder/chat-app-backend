import { createServer } from "http";
import { Server } from "socket.io";
import { saveChatToDB } from "./save_chatToDB.js";
import app from "./app.js";

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://127.0.0.1:5500", process.env.CLIENT_URL].filter(Boolean),
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("sendToBackend", async (data) => {
    try {
      console.log("Message Received:", data);

      await saveChatToDB(data);

      io.emit("sendToFrontend", data);
    } catch (error) {
      console.error("Message save error:", error);

      socket.emit("messageError", {
        success: false,
        message: "Message could not be saved",
      });
    }
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

export default server;
