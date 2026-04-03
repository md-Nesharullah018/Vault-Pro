


import React from "react";
import { motion } from "framer-motion";
import useTransactions from "../hooks/useTransactions"; 
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceChart from "../components/dashboard/BalanceChart";
import ExpenseChart from "../components/dashboard/ExpenseChart";
import SpendingInsights from "../components/dashboard/SpendingInsights";
import AddTransactionModal from "../components/transactions/AddTransactionModal";
import TransactionTable from "../components/transactions/TransactionTable";

const Dashboard = () => {
  const { role } = useTransactions(); 

  return (

    <div className="min-h-screen dark:bg-[#0a0a0c]  bg-slate-50 transition-colors duration-500">
      
      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-12">

        <motion.header 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 dark:border-white/[0.03] pb-10"
        >
          <div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white">
              Vault <span className="text-orange-500">Analytics</span>
            </h1>
            <p className="text-slate-500 dark:text-stone-500 mt-2 font-medium tracking-wide">
              Welcome back, <span className="capitalize text-orange-600 dark:text-orange-500/80 font-black">{role}</span>.
            </p>
          </div>
          
          <div className="flex items-center gap-3 px-5 py-2.5 bg-white/50 dark:bg-orange-500/5 border border-slate-200 dark:border-orange-500/10 rounded-full backdrop-blur-md shadow-xl">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
            <span className="text-slate-500 dark:text-stone-400 text-[10px] font-black uppercase tracking-[3px]">System Secure</span>
          </div>
        </motion.header>

        <section className="relative">
          <SummaryCards />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="p-1">
            <BalanceChart />
          </div>
          <div className="p-1">
            <ExpenseChart />
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
          <div className="xl:col-span-2 space-y-10">
            <SpendingInsights />
            
            <div className="bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-white/[0.03] rounded-[32px] overflow-hidden shadow-2xl">
               <TransactionTable />
            </div>
          </div>
          
          <aside className="sticky top-24 space-y-8">
             <div className="transform hover:scale-[1.02] transition-transform duration-500">
                <AddTransactionModal />
             </div>

             <div className="p-6 bg-stone-900/30 border border-white/[0.05] rounded-[24px] relative overflow-hidden group shadow-2xl">

                <div className="absolute top-0 left-0 w-1 h-full bg-orange-600/50 group-hover:bg-orange-500 transition-colors duration-500" />
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs">🛡️</span>
                  <h4 className="text-stone-400 text-[10px] font-black uppercase tracking-[3px] group-hover:text-stone-200 transition-colors">
                    Node Status
                  </h4>
                </div>
                
                <p className="text-stone-500 text-xs leading-relaxed font-medium">
                  Secure sync active. Your data is encrypted and stored in a <span className="text-orange-500/70">private vault node</span>.
                </p>
             </div>
          </aside>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;