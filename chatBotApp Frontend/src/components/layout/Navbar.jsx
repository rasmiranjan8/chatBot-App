import { Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <button className="md:hidden">
        <Menu />
      </button>

      <h2 className="text-lg font-semibold">Chat</h2>

      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
        R
      </div>
    </header>
  );
}

export default Navbar;
