
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const { role, setRole } = useContext(AppContext);

  const toggleRole = () => {
    const newRole = role === "admin" ? "viewer" : "admin";
    setRole(newRole);
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Transactions", path: "/transactions", icon: "💸" },
    { name: "Reports", path: "/reports", icon: "📈" },
  ];

  return (
    <aside className="sticky top-0 h-screen w-64 bg-[#0a0a0c] border-r border-emerald-900/20 p-6 flex flex-col justify-between overflow-y-auto">
      <div>

        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black font-black shadow-[0_0_15px_rgba(16,185,129,0.3)]">V</div>
          <h2 className="text-white font-bold text-xl tracking-tight">Vault<span className="text-emerald-500">Pro</span></h2>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl transition-all duration-300 font-medium group ${
                  isActive 
                    ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 shadow-lg shadow-emerald-500/5" 
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent"
                }`
              }
            >
              <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-emerald-900/20 pt-6">
        <div className="mb-4 px-2">
          <p className="text-[10px] text-gray-600 uppercase tracking-[2px] font-bold">Access Control</p>
          <div className="flex items-center gap-2 mt-1">
             <div className={`w-1.5 h-1.5 rounded-full ${role === 'admin' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-gray-600'}`} />
             <p className="text-xs text-gray-400 font-medium capitalize">{role} Mode</p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={toggleRole}
          className={`w-full p-3 rounded-xl border flex items-center justify-center gap-3 transition-all duration-300 ${
            role === "admin" 
            ? "bg-emerald-500 border-emerald-400 text-black shadow-[0_0_25px_rgba(16,185,129,0.2)]" 
            : "bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600 hover:bg-gray-800/50"
          }`}
        >
          <span className="text-[11px] font-black uppercase tracking-wider">
            {role === "admin" ? "Admin Access" : "Switch to Admin"}
          </span>
        </motion.button>
      </div>
    </aside>
  );
};

export default Sidebar;