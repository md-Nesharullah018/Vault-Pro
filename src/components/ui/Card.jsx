

import React from "react";
import { motion } from "framer-motion";

const Card = ({ children, title, icon, className = "", delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ y: -8, scale: 1.01 }}
      className={`
        relative group overflow-hidden
        /* Pure Charcoal Black Background */
        bg-[#0a0a0a] 
        /* Subtle Gold/Bronze Border */
        border border-stone-800/60 
        p-7 rounded-[28px] 
        /* Deep Shadow for elevation */
        shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]
        /* Hover pe Red-Gold Border chamkega */
        hover:border-red-900/40 
        transition-all duration-500 ease-out
        ${className}
      `}
    >

      <div className="absolute -top-16 -right-16 w-48 h-48 bg-red-900/10 blur-[90px] rounded-full group-hover:bg-red-600/20 transition-all duration-700" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-amber-900/5 blur-[80px] rounded-full group-hover:bg-amber-600/10 transition-all duration-700" />

      <div className="relative z-10">
        {(title || icon) && (
          <div className="flex items-center gap-4 mb-6">
            {icon && (
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#141414] border border-stone-800 text-amber-500 text-2xl shadow-inner group-hover:text-red-500 transition-colors duration-500">
                {icon}
              </div>
            )}
            {title && (
              <h3 className="text-stone-500 text-[10px] font-black uppercase tracking-[4px] group-hover:text-amber-500/80 transition-colors duration-500">
                {title}
              </h3>
            )}
          </div>
        )}

        <div className="text-stone-300 group-hover:text-white transition-colors duration-300 leading-relaxed">
          {children}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-gradient-to-r from-red-800 via-amber-600 to-red-800 group-hover:w-full transition-all duration-700 ease-in-out shadow-[0_0_15px_rgba(220,38,38,0.4)]" />

      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
    </motion.div>
  );
};

export default Card;