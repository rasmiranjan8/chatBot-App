import { create } from "zustand";

import * as chatService from "../services/chatService";
import useMessageStore from "./messageStore";

const useChatStore = create((set) => ({
  sending: false,

  error: null,

  sendMessage: async (conversationId, content) => {
    set({
      sending: true,
      error: null,
    });

    try {
      const messageStore = useMessageStore.getState();

      messageStore.addTemporaryMessage(content);

      messageStore.showTyping();

      await chatService.sendPrompt(conversationId, content);

      await messageStore.loadMessages(conversationId);

      messageStore.hideTyping();

      set({
        sending: false,
      });
    } catch (error) {
      console.error("Chat Error:", error);

      set({
        sending: false,
        error: error.response?.data?.message ?? "Unable to send message.",
      });
    }
  },
}));

export default useChatStore;
