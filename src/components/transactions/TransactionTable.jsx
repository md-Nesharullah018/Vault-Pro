

import { useState } from "react";
import useTransactions from "../../hooks/useTransactions"; 
import { formatCurrency } from "../../utils/formatCurrency";
import Button from "../ui/Button"; 
import Card from "../ui/Card"; 
import Modal from "../ui/Modal";
import Input from "../ui/Input";

import Swal from 'sweetalert2';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const TransactionTable = () => {
  const { transactions = [], filter, setFilter, setTransactions } = useTransactions();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState("");

  const filtered = transactions.filter((t) => {
    const matchesFilter = filter === "all" || t.type === filter;
    const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleRowClick = (txn) => {
    setSelectedTxn(txn);
    setEditValue(txn.category);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleDelete = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#f97316', 
      cancelButtonColor: '#1c1c1c',
      confirmButtonText: 'Yes, delete it!',
      background: '#0a0a0a',
      color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedTxns = transactions.filter(t => t.id !== selectedTxn.id);
        setTransactions(updatedTxns);
        setIsModalOpen(false);

        toast.error("🗑️ Entry Deleted Successfully", { theme: "dark" });
      }
    });
  };

  const handleRenameSave = () => {
    if (!editValue.trim()) {
      toast.warning("Name cannot be empty!", { theme: "dark" });
      return;
    }

    const updatedTxns = transactions.map(t => 
      t.id === selectedTxn.id ? { ...t, category: editValue } : t
    );
    setTransactions(updatedTxns);
    setIsEditing(false);
    setSelectedTxn({ ...selectedTxn, category: editValue });

    toast.success("✅ Updated Successfully", { 
        theme: "dark",
        autoClose: 2000 
    });
  };

  return (
    <Card title="Transaction History" icon="📜">

      <ToastContainer position="top-right" />

      <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
        <div className="relative w-full md:w-1/2 group">
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-[#111111] border border-white/[0.05] text-white p-3 pl-12 rounded-2xl w-full outline-none focus:border-orange-500/50 transition-all shadow-inner"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-4 top-3.5 opacity-40 group-focus-within:opacity-100 transition-opacity">🔍</span>
        </div>
        
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-[#111111] border border-white/[0.05] text-stone-300 p-3 rounded-2xl w-full md:w-1/4 outline-none focus:border-orange-500/50 transition-all cursor-pointer font-medium"
        >
          <option value="all">All Activity</option>
          <option value="income">Credits</option>
          <option value="expense">Debits</option>
        </select>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left">
          <thead>
            <tr className="text-stone-500 border-b border-white/[0.03] text-[11px] font-black uppercase tracking-[3px]">
              <th className="px-6 py-4">Timeline</th>
              <th className="px-6 py-4">Source</th>
              <th className="px-6 py-4 text-right">Value</th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.02]">
            {filtered.map((txn) => (
              <tr 
                key={txn.id} 
                onClick={() => handleRowClick(txn)} 
                className="group hover:bg-orange-500/[0.03] transition-all cursor-pointer"
              >
                <td className="px-6 py-5 text-stone-500 text-xs font-medium">{txn.date}</td>
                <td className="px-6 py-5 text-white font-bold group-hover:text-orange-500 transition-colors">{txn.category}</td>
                <td className={`px-6 py-5 text-right font-black tracking-tight ${txn.type === 'income' ? 'text-orange-500' : 'text-white'}`}>
                  {formatCurrency(txn.amount)}
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all ${
                    txn.type === "income" 
                    ? "bg-orange-500/5 text-orange-500 border-orange-500/20 shadow-[0_0_10px_rgba(249,115,22,0.1)]" 
                    : "bg-white/5 text-stone-400 border-white/10"
                  }`}>
                    {txn.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="ENTRY DETAILS">
        {selectedTxn && (
          <div className="space-y-8 py-4">
            <div className="p-8 bg-[#0a0a0a] rounded-[32px] border border-white/[0.03] text-center shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
               <p className="text-stone-500 text-[10px] font-black uppercase tracking-[4px] mb-4">Amount Record</p>
               <h4 className={`text-5xl font-black ${selectedTxn.type === 'income' ? 'text-orange-500' : 'text-white'}`}>
                 {formatCurrency(selectedTxn.amount)}
               </h4>
               <p className="text-stone-600 text-xs mt-4 font-medium tracking-wide">
                 Processed on {selectedTxn.date} • {selectedTxn.category}
               </p>
            </div>

            {isEditing ? (
              <div className="space-y-4">
                <Input 
                  label="RENAME IDENTIFIER" 
                  value={editValue} 
                  onChange={(e) => setEditValue(e.target.value)}
                  className="bg-[#111111] border-white/10 focus:border-orange-500/50"
                  autoFocus
                />
                <div className="flex gap-3">
                  <Button className="flex-1 bg-orange-600 hover:bg-orange-500 text-black font-black uppercase text-xs tracking-widest py-4 rounded-2xl" onClick={handleRenameSave}>Confirm</Button>
                  <Button variant="secondary" className="px-8 border-white/10 text-stone-400" onClick={() => setIsEditing(false)}>Abort</Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <Button variant="secondary" className="flex items-center justify-center gap-3 py-4 rounded-2xl border-white/10 text-stone-300 hover:text-white transition-all" onClick={() => setIsEditing(true)}>
                  <span>✏️</span> Edit
                </Button>
                <Button variant="secondary" className="flex items-center justify-center gap-3 py-4 rounded-2xl border-red-900/30 text-red-500/70 hover:bg-red-500/10 transition-all" onClick={handleDelete}>
                  <span>✖</span> Delete
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </Card>
  );
};

export default TransactionTable;