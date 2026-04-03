
import { useState } from "react";
import useTransactions from "../../hooks/useTransactions"; 
import Button from "../ui/Button"; 
import Card from "../ui/Card"; 
import Input from "../ui/Input";

const AddTransactionModal = () => {
  const { addTransaction, role } = useTransactions();

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  if (role !== "admin") return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.date || !form.amount || !form.category) {
      alert("Please fill all fields!");
      return;
    }

    addTransaction({
      ...form,
      amount: Number(form.amount),
      id: Date.now(),
    });

    setForm({ date: "", amount: "", category: "", type: "expense" });
  };

  return (
    <Card title="Add Transaction" icon="➕">
      <form onSubmit={handleSubmit} className="grid gap-6 mt-4">
        
        <Input
          label="Date"
          type="date"
          required
          className="[&::-webkit-calendar-picker-indicator]:invert opacity-80 focus:opacity-100"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <Input
          label="Amount"
          type="number"
          placeholder="0.00"
          required
          icon="₹"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <Input
          label="Category"
          type="text"
          placeholder="e.g. Shopping, Salary, Rent"
          required
          icon="🏷️"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <div className="flex flex-col gap-2 w-full">
          <label className="text-stone-500 text-[10px] font-black uppercase tracking-[3px] ml-1">
            Transaction Type
          </label>
          <div className="relative group">
            <select
              className="w-full bg-[#111111] border border-white/[0.05] text-white p-4 rounded-2xl outline-none transition-all duration-300 focus:border-orange-500/40 appearance-none cursor-pointer group-hover:border-white/[0.1] font-medium text-sm"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="expense" className="bg-[#111111]">Expense 📉</option>
              <option value="income" className="bg-[#111111]">Income 📈</option>
            </select>
            
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-600 group-focus-within:text-orange-500 transition-colors">
              ▼
            </div>
          </div>
        </div>

        <Button 
          type="submit" 
          className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-white font-black uppercase tracking-[2px] text-xs transition-all transform active:scale-[0.98] shadow-[0_10px_20px_-10px_rgba(249,115,22,0.4)] rounded-2xl"
        >
          Authorize Transaction
        </Button>

        <p className="text-[9px] text-stone-600 text-center uppercase font-black tracking-[3px] mt-2">
          Encrypted Node • Secure Handshake
        </p>
      </form>
    </Card>
  );
};

export default AddTransactionModal;