
import React from "react";
import { motion } from "framer-motion";

const TransactionRow = ({ txn }) => {
  const { date, category, amount, type } = txn;

  const isIncome = type === "income";

  return (
    <motion.tr
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ backgroundColor: "rgba(249, 115, 22, 0.03)" }}
      className="border-b border-white/[0.02] group transition-all duration-300 cursor-pointer"
    >

      <td className="px-6 py-5 text-stone-500 text-[11px] font-medium tracking-wider">
        {date}
      </td>

      <td className="px-6 py-5">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm border ${
            isIncome 
              ? "bg-orange-500/5 border-orange-500/20 text-orange-500" 
              : "bg-white/5 border-white/10 text-stone-400"
          }`}>
            {isIncome ? "↑" : "↓"}
          </div>
          <span className="text-white font-bold group-hover:text-orange-500 transition-colors duration-300">
            {category}
          </span>
        </div>
      </td>

      <td className="px-6 py-5 text-right">
        <span className={`text-sm font-black tracking-tight ${
          isIncome ? "text-orange-500" : "text-white"
        }`}>
          {isIncome ? "+" : "-"} ₹{amount.toLocaleString()}
        </span>
      </td>

      <td className="px-6 py-5 text-center">
        <span
          className={`px-3 py-1 text-[9px] font-black uppercase tracking-[2px] rounded-full border transition-all duration-300 ${
            isIncome
              ? "bg-orange-500/10 text-orange-500 border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.05)]"
              : "bg-white/5 text-stone-500 border-white/10 group-hover:border-white/20"
          }`}
        >
          {type}
        </span>
      </td>
    </motion.tr>
  );
};

export default TransactionRow;