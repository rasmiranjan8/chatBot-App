import { useState } from "react";

import { MessageSquare, MoreVertical, Pencil, Trash2 } from "lucide-react";
import useConversationStore from "../../store/conversationStore";
import DropdownMenu from "../common/DropdownMenu";

function ConversationItem({ conversation }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const selectedConversation = useConversationStore(
    (state) => state.selectedConversation,
  );

  const selectConversation = useConversationStore(
    (state) => state.selectConversation,
  );

  const active = selectedConversation?.id === conversation.id;

  const handleClick = () => {
    console.log("Conversation clicked");

    selectConversation(conversation);
  };

  const renameConversation = useConversationStore(
    (state) => state.renameConversation,
  );

  const deleteConversation = useConversationStore(
    (state) => state.deleteConversation,
  );

  return (
    <div
      onClick={handleClick}
      className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-3 transition ${
        active ? "bg-black text-white" : "hover:bg-gray-100"
      }`}
    >
      <div className="flex items-center gap-3">
        <MessageSquare size={18} />

        <span className="truncate">{conversation.title}</span>
      </div>
      <div className="relative">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
        >
          <MoreVertical size={18} />
        </button>

        <DropdownMenu open={menuOpen} onClose={() => setMenuOpen(false)}>
          <button
            className="flex w-full items-center gap-2 px-4 py-2 hover:bg-gray-100"
            onClick={async () => {
              const title = window.prompt(
                "Enter new title",
                conversation.title,
              );

              if (!title?.trim()) return;

              await renameConversation(conversation.id, title.trim());

              setMenuOpen(false);
            }}
          >
            <Pencil size={16} />
            Edit Title
          </button>

          <button
            className="flex w-full items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
            onClick={async () => {
              const confirmed = window.confirm("Delete this conversation?");

              if (!confirmed) return;

              await deleteConversation(conversation.id);

              setMenuOpen(false);
            }}
          >
            <Trash2 size={16} />
            Delete Chat
          </button>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default ConversationItem;
