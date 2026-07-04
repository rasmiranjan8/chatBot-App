import {
  getConversationsApi,
  createConversationApi,
  updateConversationApi,
  deleteConversationApi,
  getConversationByIdApi,
} from "../api/conversationApi";

export const getConversations = async () => {
  const response = await getConversationsApi();
  return response.data;
};

export const createConversation = async (data) => {
  const response = await createConversationApi(data);
  return response.data;
};

export const updateConversation = async (id, data) => {
  const response = await updateConversationApi(id, data);
  return response.data;
};

export const getConversationById = async (id) => {
  const response = await getConversationByIdApi(id);
  return response.data;
};
export const renameConversation = async (id, title) => {
  const response = await updateConversationApi(id, {
    title,
  });

  return response.data;
};

export const deleteConversation = async (id) => {
  await deleteConversationApi(id);
};
