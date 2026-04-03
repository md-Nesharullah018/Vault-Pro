
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar"; 
import Dashboard from "./pages/Dashboard";
import TransactionTable from "./components/transactions/TransactionTable";
import Reports from "./pages/Reports";

function App() {
  return (
    <div className="flex bg-white dark:bg-[#0a0a0c] min-h-screen text-slate-900 dark:text-white transition-colors duration-500">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<div className="max-w-7xl mx-auto"><TransactionTable /></div>} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
