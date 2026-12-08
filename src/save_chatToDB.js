import { chatModel } from "./chat_model.js";

export async function saveChatToDB(data) {
  try {
    const { message, id, time } = data;

    const savedMessage = await chatModel.create({
      message,
      userID: id,
      time,
    });

    return savedMessage;
  } catch (error) {
    console.error("Error saving chat to DB:", error);
    throw error;
  }
}
