import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function PasswordInput({ label, value, onChange, name,error }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-5">
      <label className="mb-2 block font-medium">{label}</label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={value}
          name={name}
          onChange={onChange}
          className="
                    w-full
                    rounded-lg
                    border
                    px-4
                    py-3
                    pr-12
                    outline-none
                    focus:border-black
                    "
        />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    "
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;
