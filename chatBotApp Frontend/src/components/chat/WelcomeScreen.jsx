import { BotMessageSquare } from "lucide-react";

function WelcomeScreen() {
  return (
    <div
      className="
            flex
            flex-1
            flex-col
            items-center
            justify-center
            bg-gray-50
            px-6
            text-center
            "
    >
      <div
        className="
                mb-6
                rounded-full
                bg-black
                p-5
                text-white
                "
      >
        <BotMessageSquare size={40} />
      </div>

      <h1
        className="
                text-4xl
                font-bold
                "
      >
        Welcome
      </h1>

      <p
        className="
                mt-3
                max-w-xl
                text-gray-500
                "
      >
        Start a new conversation and ask anything.
      </p>
    </div>
  );
}

export default WelcomeScreen;
