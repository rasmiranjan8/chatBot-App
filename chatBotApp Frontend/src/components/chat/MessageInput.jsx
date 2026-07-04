function MessageInput({ value, onChange, onKeyDown, disabled }) {
  return (
    <textarea
      autoFocus
      rows={1}
      value={value}
      disabled={disabled}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder="Ask anything..."
      className="
        min-h-[48px]    
        max-h-40
        w-full
        resize-none
        rounded-xl
        border
        border-gray-300
        bg-white
        px-4
        py-3
        outline-none
        focus:border-black
      "
    />
  );
}

export default MessageInput;
