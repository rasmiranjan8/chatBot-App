import { SendHorizontal } from "lucide-react";

function SendButton({ disabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-xl
        bg-black
        text-white
        transition
        hover:bg-gray-800
        disabled:cursor-not-allowed
        disabled:opacity-50
      "
    >
      <SendHorizontal size={20} />
    </button>
  );
}

export default SendButton;
