
import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { FiBell, FiSun, FiMoon, FiShield } from "react-icons/fi"; 

const Navbar = () => {
  const { theme, toggleTheme } = useContext(AppContext);

  return (
    <motion.nav

      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} 
      className="sticky top-0 z-[50] flex justify-between items-center px-6 md:px-10 py-5 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-2xl border-b border-gray-200 dark:border-white/[0.03] transition-colors duration-500"
    >

  
      <div className="flex items-center gap-4">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 bg-orange-600 rounded-2xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] cursor-pointer"
        >
          <FiShield size={20} />
        </motion.div>
        <h1 className="text-xl font-black tracking-tighter text-slate-900 dark:text-white hidden md:block">
          Vault <span className="text-orange-500">Pro</span>
        </h1>
      </div>


      <div className="flex items-center gap-4 md:gap-8">
        
    
        <button className="hidden sm:block p-2.5 text-stone-500 hover:text-orange-500 transition-colors duration-300">
          <FiBell size={20} />
        </button>

        <button 
          onClick={toggleTheme} 
          className="p-2.5 rounded-2xl bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.05] text-gray-500 dark:text-stone-400 hover:text-orange-500 transition-all shadow-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div 
              key={theme} 
              initial={{ rotate: -90, opacity: 0 }} 
              animate={{ rotate: 0, opacity: 1 }} 
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
            </motion.div>
          </AnimatePresence>
        </button>

  
        <div className="flex items-center gap-4 pl-4 md:pl-8 border-l border-gray-200 dark:border-white/[0.05] group cursor-pointer">
          <div className="text-right hidden md:block leading-none">
            <p className="text-sm font-black text-slate-900 dark:text-white">
              Md Nesharullah
            </p>
            <p className="text-[9px] text-orange-500 font-black uppercase tracking-[2px] mt-1.5">
              Command Center
            </p>
          </div>
          
          <motion.div 
            whileHover={{ borderColor: "rgba(249, 115, 22, 0.5)" }}
            className="w-10 h-10 rounded-2xl bg-gradient-to-br from-stone-800 to-black border border-white/[0.1] flex items-center justify-center text-white font-black text-xs shadow-xl transition-all duration-500 overflow-hidden relative"
          >

             <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/10 transition-colors" />
             MN
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;