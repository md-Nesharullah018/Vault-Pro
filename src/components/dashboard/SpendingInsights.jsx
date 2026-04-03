
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";
import Card from "../ui/Card";

const SpendingInsights = () => {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter((t) => t.type === "expense");

  if (expenses.length === 0) {
    return (
      <Card title="Analytics">
        <div className="text-stone-600 font-medium py-4">
          Data stream empty.
        </div>
      </Card>
    );
  }

  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals = {};
  expenses.forEach(({ category, amount }) => {
    categoryTotals[category] = (categoryTotals[category] || 0) + amount;
  });

  const highestCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b
  );

  const getMonthKey = (dateStr) => dateStr.slice(0, 7);

  const monthlyTotals = {};
  expenses.forEach(({ date, amount }) => {
    const month = getMonthKey(date);
    monthlyTotals[month] = (monthlyTotals[month] || 0) + amount;
  });

  const months = Object.keys(monthlyTotals).sort();
  const lastMonth = months[months.length - 2];
  const thisMonth = months[months.length - 1];

  const diff =
    lastMonth && thisMonth
      ? monthlyTotals[thisMonth] - monthlyTotals[lastMonth]
      : 0;

  return (
    <Card title="Financial Analytics" icon="🔥">

      <div className="grid grid-cols-2 gap-4 mt-2">

 
        <div className="bg-[#111111] p-5 rounded-2xl border border-white/[0.03] hover:border-orange-500/30 transition-all duration-500 shadow-2xl">
          <p className="text-stone-500 text-[9px] font-bold uppercase tracking-[3px]">Total Burn</p>
          <h3 className="text-2xl font-black text-white mt-2">
            ₹{totalExpense.toLocaleString()}
          </h3>
        </div>

        <div className="bg-[#111111] p-5 rounded-2xl border border-white/[0.03] hover:border-orange-500/30 transition-all duration-500">
          <p className="text-stone-500 text-[9px] font-bold uppercase tracking-[3px]">Major Drain</p>
          <h3 className="text-xl font-bold text-orange-500 mt-2 capitalize italic">
            {highestCategory}
          </h3>
        </div>

        <div className="bg-[#111111] p-5 rounded-2xl border border-white/[0.03] hover:border-orange-500/30 transition-all duration-500">
          <p className="text-stone-500 text-[9px] font-bold uppercase tracking-[3px]">Active Cycle</p>
          <h3 className="text-xl font-bold text-stone-200 mt-2">
            ₹{(thisMonth ? monthlyTotals[thisMonth] : 0).toLocaleString()}
          </h3>
        </div>


        {lastMonth && thisMonth && (
          <div className="bg-[#111111] p-5 rounded-2xl border border-white/[0.03] hover:border-orange-500/30 transition-all duration-500">
            <p className="text-stone-500 text-[9px] font-bold uppercase tracking-[3px]">Volatility</p>
            <div className="flex items-baseline gap-1 mt-2">
               <span className={`text-xl font-black ${diff > 0 ? "text-red-600" : "text-orange-500"}`}>
                {diff > 0 ? "+" : "-"}
              </span>
              <h3 className={`text-xl font-black ${diff > 0 ? "text-red-600" : "text-orange-500"}`}>
                ₹{Math.abs(diff).toLocaleString()}
              </h3>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default SpendingInsights;