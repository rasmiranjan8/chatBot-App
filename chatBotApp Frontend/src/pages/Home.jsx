import { useEffect } from "react";
import ChatLayout from "../components/layout/ChatLayout";
import useConversationStore from "../store/conversationStore";

function Home() {
  const loadConversations = useConversationStore(
    (state) => state.loadConversations,
  );

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  return <ChatLayout />;
}

export default Home;
