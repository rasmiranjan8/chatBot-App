import api from "./axios";
import API_ENDPOINTS from "../utils/apiEndpoints";

export const getConversationsApi = () => {
  return api.get(API_ENDPOINTS.CONVERSATION.GET_ALL);
};

export const createConversationApi = (data) => {
  return api.post(API_ENDPOINTS.CONVERSATION.CREATE, data);
};

export const updateConversationApi = (id, data) => {
  return api.put(API_ENDPOINTS.CONVERSATION.UPDATE(id), data);
};

export const deleteConversationApi = (id) => {
  return api.delete(API_ENDPOINTS.CONVERSATION.DELETE(id));
};

export const getConversationByIdApi = (id) => {
  return api.get(API_ENDPOINTS.CONVERSATION.GET_BY_ID(id));
};
