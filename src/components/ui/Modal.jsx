

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";

const Modal = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}

            className="relative w-full max-w-lg bg-[#0d0d0d] border border-white/[0.05] rounded-[32px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] overflow-hidden"
          >

            <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-600/10 blur-[90px] rounded-full pointer-events-none" />
            

            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

            <div className="flex items-center justify-between p-8 border-b border-white/[0.03]">
              <h2 className="text-sm font-black text-white uppercase tracking-[4px]">
                {title}
              </h2>
              <button
                onClick={onClose}
                className="p-2.5 rounded-2xl bg-white/[0.03] text-stone-500 hover:text-orange-500 hover:bg-orange-500/10 transition-all duration-300 border border-white/[0.05]"
              >
                <FiX size={18} />
              </button>
            </div>


            <div className="p-8">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;