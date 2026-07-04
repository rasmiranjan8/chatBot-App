import { Search } from "lucide-react";

function SearchConversation() {
  return (
    <div className="px-4">
      <div
        className="
                flex
                items-center
                rounded-xl
                border
                px-3
                py-2
                "
      >
        <Search size={18} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search chats..."
          className="
                    ml-2
                    w-full
                    border-none
                    bg-transparent
                    outline-none
                    "
        />
      </div>
    </div>
  );
}

export default SearchConversation;
