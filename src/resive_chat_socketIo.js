import { createServer } from "http";
import { Server } from "socket.io";
import { saveChatToDB } from "./save_chatToDB.js";
import app from "./app.js";

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("sendToBackend", (data) => {
    console.log("Message Received:", data);
    saveChatToDB(data);
    io.emit("sendToFrontend", data);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

export default server;
