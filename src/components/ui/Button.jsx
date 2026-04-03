import React from "react";
import { motion } from "framer-motion";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary", 
  size = "md",
  disabled = false,
  loading = false,
  className = "",
}) => {

  const baseStyle =
    "rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md",
    secondary:
      "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700",
    danger:
      "bg-red-600 text-white hover:bg-red-700 shadow-md",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.03 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyle}
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}

      {children}
    </motion.button>
  );
};

export default Button;