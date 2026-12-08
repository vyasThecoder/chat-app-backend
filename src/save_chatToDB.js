import { chatModel } from "./chat_model.js";

export async function saveChatToDB(data) {
  const { message, id, time } = data;
  try {
    await chatModel.create({
      message,
      userID: id,
      time,
    });
  } catch (error) {
    console.log("err save chat db", error);
  }
}
