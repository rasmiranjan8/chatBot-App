import { Bot, User } from "lucide-react";
import MarkdownRenderer from "./MarkdownRenderer";

function MessageBubble({ message }) {
  const isUser = message.role === "USER";

  return (
    <div className={`mb-6 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
    w-full
    max-w-3xl
    rounded-2xl
    px-5
    py-3
    shadow-sm
    ${isUser ? "bg-blue-600 text-white" : " bg-white"}
  `}
      >
        {/* Avatar */}
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full ${
            isUser ? "bg-blue-600 text-white" : "bg-black text-white"
          }`}
        >
          {isUser ? <User size={18} /> : <Bot size={18} />}
        </div>

        {/* Bubble */}
        <div
          className={`rounded-2xl px-5 py-3 shadow-sm ${
            isUser ? "bg-blue-600 text-white" : "bg-white "
          }`}
        >
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {isUser ? (
              <p className="whitespace-pre-wrap wrap-break-word">
                {message.content}
              </p>
            ) : (
              <MarkdownRenderer content={message.content} />
            )}
          </div>

          <p
            className={`mt-2 text-xs ${
              isUser ? "text-blue-100" : "text-gray-400"
            }`}
          >
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;
