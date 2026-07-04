import { MessageSquarePlus } from "lucide-react";
import useConversationStore from "../../store/conversationStore";

function NewChatButton() {
  const createConversation = useConversationStore(
    (state) => state.createConversation,
  );

  return (
    <div className="p-4">
      <button
        onClick={createConversation}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 font-medium text-white transition hover:bg-gray-800"
      >
        <MessageSquarePlus size={18} />
        <span>New Chat</span>
      </button>
    </div>
  );
}

export default NewChatButton;
