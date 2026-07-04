import LoadingSpinner from "../common/LoadingSpinner";

function AuthButton({ children, loading, ...props }) {
  return (
    <button
      {...props}
      disabled={loading}
      className="
        flex
        w-full
        items-center
        justify-center
        rounded-lg
        bg-black
        py-3
        font-medium
        text-white
        transition
        hover:bg-gray-800
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    >
      {loading ? <LoadingSpinner /> : children}
    </button>
  );
}

export default AuthButton;
