function TypingIndicator() {
  return (
    <div className="mb-6 flex justify-start">
      <div className="rounded-2xl border bg-white px-5 py-4 shadow-sm">
        <div className="flex gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500"></span>
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-gray-500"
            style={{ animationDelay: "0.2s" }}
          ></span>
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-gray-500"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;
