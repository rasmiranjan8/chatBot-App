import ConversationItem from "./ConversationItem";
import useConversationStore from "../../store/conversationStore";

function ConversationList() {
  const conversations = useConversationStore((state) => state.conversations);

  return (
    <div className="mt-4 flex-1 overflow-y-auto px-3">
      {conversations.map((conversation) => (
        <ConversationItem key={conversation.id} conversation={conversation} />
      ))}
    </div>
  );
}

export default ConversationList;
