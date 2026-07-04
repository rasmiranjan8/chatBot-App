import { useEffect, useRef } from "react";

function DropdownMenu({ open, onClose, children }) {
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={menuRef}
      className="absolute right-0 top-10 z-50 w-44 rounded-lg border bg-white py-2 shadow-lg"
    >
      {children}
    </div>
  );
}

export default DropdownMenu;
