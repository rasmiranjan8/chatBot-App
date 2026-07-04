import { create } from "zustand";
import * as messageService from "../services/messageService";

const useMessageStore = create((set) => ({
  messages: [],

  loading: false,

  isTyping: false,

  error: null,
  showTyping: () =>
    set({
      isTyping: true,
    }),

  hideTyping: () =>
    set({
      isTyping: false,
    }),
  addTemporaryMessage: (content) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: `temp-${Date.now()}`,
          content,
          role: "USER",
          createdAt: new Date().toISOString(),
          temporary: true,
        },
      ],
    })),

  loadMessages: async (conversationId) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const messages = await messageService.getMessages(conversationId);

      set({
        messages,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message ?? "Unable to load messages.",
      });
    }
  },

  clearMessages: () =>
    set({
      messages: [],
    }),
}));

export default useMessageStore;
