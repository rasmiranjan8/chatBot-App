import useConversationStore from "../../store/conversationStore";

function ChatHeader() {
  const conversation = useConversationStore(
    (state) => state.selectedConversation,
  );

  return (
    <header
      className="
            flex
            h-16
            items-center
            
            bg-white
            px-6
            "
    >
      <h2
        className="
                text-lg
                font-semibold
                "
      >
        {conversation ? conversation.title : "New Chat"}
      </h2>
    </header>
  );
}

export default ChatHeader;
