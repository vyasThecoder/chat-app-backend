import { connectDB } from "./db.js";
import server from "./src/resive_chat_socketIo.js";

async function startServer() {
  await connectDB();

  server.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
  });
}

startServer();
