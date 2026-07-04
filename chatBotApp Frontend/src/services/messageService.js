import {
  getMessagesApi,
  getMessageApi,
  updateMessageApi,
  deleteMessageApi,
} from "../api/messageApi";

export const getMessages = async (conversationId) => {
  const response = await getMessagesApi(conversationId);
  return response.data;
};

export const getMessage = async (id) => {
  const response = await getMessageApi(id);
  return response.data;
};

export const updateMessage = async (id, data) => {
  const response = await updateMessageApi(id, data);
  return response.data;
};

export const deleteMessage = async (id) => {
  await deleteMessageApi(id);
};
