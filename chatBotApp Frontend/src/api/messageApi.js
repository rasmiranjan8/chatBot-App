import api from "./axios";
import API_ENDPOINTS from "../utils/apiEndpoints";

export const getMessagesApi = (conversationId) => {
  return api.get(API_ENDPOINTS.MESSAGE.GET_ALL(conversationId));
};

export const getMessageApi = (id) => {
  return api.get(`/message/${id}`);
};

export const updateMessageApi = (id, data) => {
  return api.put(API_ENDPOINTS.MESSAGE.UPDATE(id), data);
};

export const deleteMessageApi = (id) => {
  return api.delete(API_ENDPOINTS.MESSAGE.DELETE(id));
};
