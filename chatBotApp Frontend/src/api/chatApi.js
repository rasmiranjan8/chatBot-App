import api from "./axios";
import API_ENDPOINTS from "../utils/apiEndpoints";

export const sendPromptApi = (conversationId, data) => {
  return api.post(API_ENDPOINTS.CHAT.SEND(conversationId), data);
};
