function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  error,
}) {
  return (
    <div className="mb-5">
      <label className="mb-2 block font-medium">{label}</label>

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className={`
          w-full
          rounded-lg
          border
          px-4
          py-3
          outline-none
          transition

          ${error ? "border-red-500" : "focus:border-black"}
        `}
      />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default AuthInput;
