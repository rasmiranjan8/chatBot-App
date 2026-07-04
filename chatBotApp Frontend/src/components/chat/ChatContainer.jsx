import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatComposer from "./ChatComposer";
import WelcomeScreen from "./WelcomeScreen";

import useConversationStore from "../../store/conversationStore";

function ChatContainer() {
  const selectedConversation = useConversationStore(
    (state) => state.selectedConversation,
  );

  return (
    <div className="flex h-full flex-col">
      <ChatHeader />

      {selectedConversation ? (
        <>
          <MessageList />

          <ChatComposer />
        </>
      ) : (
        <WelcomeScreen />
      )}
    </div>
  );
}

export default ChatContainer;
