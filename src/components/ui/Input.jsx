
import React from "react";

const Input = ({ 
  label, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  icon, 
  className = "",
  ...props 
}) => {
  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {label && (
        <label className="text-stone-500 text-[10px] font-black uppercase tracking-[3px] ml-1">
          {label}
        </label>
      )}

      <div className="relative group">

        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-600 group-focus-within:text-orange-500 transition-colors duration-300">
            {icon}
          </div>
        )}

        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full bg-[#111111] 
            border border-white/[0.05] 
            text-white p-3.5 rounded-2xl
            outline-none transition-all duration-500
            placeholder:text-stone-700 text-sm font-medium
            /* Focus effects: Orange border and subtle glow */
            focus:border-orange-500/40 
            focus:ring-8 focus:ring-orange-500/[0.03]
            ${icon ? "pl-12" : "pl-5"}
          `}
          {...props}
        />
        <div className="absolute inset-0 rounded-2xl bg-orange-500/0 group-hover:bg-white/[0.01] pointer-events-none transition-all duration-500" />
      </div>
    </div>
  );
};

export default Input;