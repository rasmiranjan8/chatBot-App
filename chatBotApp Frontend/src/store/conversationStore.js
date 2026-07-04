import { create } from "zustand";
import * as conversationService from "../services/conversationService";
import useMessageStore from "./messageStore";
import { DEFAULT_CONVERSATION_TITLE } from "../utils/constants";

const useConversationStore = create((set) => ({
  conversations: [],
  selectedConversation: null,
  loading: false,
  error: null,

  loadConversations: async () => {
    set({
      loading: true,
      error: null,
    });

    try {
      const conversations = await conversationService.getConversations();

      set({
        conversations,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message ?? "Unable to load conversations.",
      });
    }
  },

  selectConversation: async (conversation) => {
    set({
      selectedConversation: conversation,
    });

    await useMessageStore.getState().loadMessages(conversation.id);
  },

  createConversation: async () => {
    set({
      loading: true,
      error: null,
    });

    try {
      const conversation = await conversationService.createConversation({
        title: DEFAULT_CONVERSATION_TITLE,
      });

      set((state) => ({
        conversations: [conversation, ...state.conversations],

        selectedConversation: conversation,

        loading: false,
      }));

      useMessageStore.getState().clearMessages();
    } catch (error) {
      set({
        loading: false,

        error:
          error.response?.data?.message ?? "Unable to create conversation.",
      });
    }
  },

  renameConversation: async (id, title) => {
    try {
      const updated = await conversationService.renameConversation(id, title);

      set((state) => ({
        conversations: state.conversations.map((conversation) =>
          conversation.id === id ? updated : conversation,
        ),

        selectedConversation:
          state.selectedConversation?.id === id
            ? updated
            : state.selectedConversation,
      }));
    } catch (error) {
      console.error(error);
    }
  },

  deleteConversation: async (id) => {
    try {
      await conversationService.deleteConversation(id);

      set((state) => ({
        conversations: state.conversations.filter(
          (conversation) => conversation.id !== id,
        ),

        selectedConversation:
          state.selectedConversation?.id === id
            ? null
            : state.selectedConversation,
      }));

      useMessageStore.getState().clearMessages();
    } catch (error) {
      console.error(error);
    }
  },
}));

export default useConversationStore;
