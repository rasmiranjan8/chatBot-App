import useMessageStore from "../../store/messageStore";
import MessageBubble from "./MessageBubble";
import useAutoScroll from "../../hooks/useAutoScroll";
import EmptyConversation from "./EmptyConversation";
import TypingIndicator from "./TypingIndicator";

function MessageList() {
  const messages = useMessageStore((state) => state.messages);

  const isTyping = useMessageStore((state) => state.isTyping);

  const bottomRef = useAutoScroll(messages);

  if (messages.length === 0) {
    return <EmptyConversation />;
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isTyping && <TypingIndicator />}

      <div ref={bottomRef} />
    </div>
  );
}

export default MessageList;
