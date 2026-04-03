import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";

const Filters = () => {
  const { filter, setFilter } = useContext(AppContext);

  const filters = ["all", "income", "expense"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        flex flex-wrap gap-3 
        bg-gray-900 border border-gray-800 
        p-4 rounded-2xl shadow-md
      "
    >
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`
            px-4 py-2 rounded-lg text-sm capitalize
            transition-all duration-300
            ${
              filter === item
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }
          `}
        >
          {item}
        </button>
      ))}
    </motion.div>
  );
};

export default Filters;