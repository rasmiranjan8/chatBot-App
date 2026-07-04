import { BotMessageSquare } from "lucide-react";

function EmptyConversation() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="rounded-full bg-gray-200 p-4">
        <BotMessageSquare size={36} />
      </div>

      <h2 className="mt-4 text-2xl font-semibold">Start the conversation</h2>

      <p className="mt-2 text-gray-500">
        Send your first message to begin chatting.
      </p>
    </div>
  );
}

export default EmptyConversation;
