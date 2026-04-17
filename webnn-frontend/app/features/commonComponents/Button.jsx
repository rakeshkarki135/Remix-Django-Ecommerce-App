const Button = ({
  children,
  onClick,
  className = "",
  width = "",
  type = "button",
  disabled = false,
  isLoading = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${width} ${className} text-center ${
        disabled || isLoading
          ? "bg-gray-400 text-gray-200 cursor-not-allowed"
          : "bg-secondary text-white hover:bg-primary hover:shadow-blue-800/50"
      } py-4 px-8 rounded-3xl relative transition ease-in-out shadow-4xl overflow-hidden text-sm font-bold flex items-center justify-center`}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
