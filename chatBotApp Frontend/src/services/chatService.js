import { sendPromptApi } from "../api/chatApi";

export const sendPrompt = async (conversationId, content) => {
  const response = await sendPromptApi(conversationId, {
    content,
  });

  return response.data;
};
