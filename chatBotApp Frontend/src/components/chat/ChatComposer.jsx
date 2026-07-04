import { useState } from "react";

import MessageInput from "./MessageInput";
import SendButton from "./SendButton";

import useConversationStore from "../../store/conversationStore";
import useChatStore from "../../store/chatStore";

function ChatComposer() {
  const [message, setMessage] = useState("");

  const conversation = useConversationStore(
    (state) => state.selectedConversation,
  );

  const sendMessage = useChatStore((state) => state.sendMessage);

  const sending = useChatStore((state) => state.sending);

  const handleSend = async () => {
    if (sending) return;
    const content = message.trim();

    if (!content || !conversation) {
      return;
    }

    await sendMessage(conversation.id, content);

    setMessage("");
  };

  const handleKeyDown = async (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      await handleSend();
    }
  };

  return (
    <div className=" bg-white p-5">
      <div className="flex gap-3">
        <MessageInput
          value={message}
          disabled={sending}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
        />

        <SendButton
          disabled={!message.trim() || sending}
          onClick={handleSend}
        />
      </div>
    </div>
  );
}

export default ChatComposer;
