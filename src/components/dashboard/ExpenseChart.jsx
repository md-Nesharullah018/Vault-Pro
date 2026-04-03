

import React from "react";
import { Doughnut } from "react-chartjs-2";
import useTransactions from "../../hooks/useTransactions"; 
import Card from "../ui/Card";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = () => {
  const { transactions } = useTransactions();

  const expenses = transactions.filter((t) => t.type === "expense");

  const categories = [...new Set(expenses.map((t) => t.category))];

  const values = categories.map((cat) =>
    expenses
      .filter((t) => t.category === cat)
      .reduce((acc, t) => acc + t.amount, 0)
  );

  const totalExpense = values.reduce((acc, val) => acc + val, 0);

  const data = {
    labels: categories,
    datasets: [
      {
        data: values,
       
        backgroundColor: [
          "#f97316", 
          "#fbbf24", 
          "#f43f5e", 
          "#64748b", 
          "#a855f7", 
          "#0ea5e9", 
        ],
        hoverBackgroundColor: [
          "#ea580c", "#d97706", "#e11d48", "#475569", "#9333ea", "#0284c7"
        ],
        borderWidth: 0,
        cutout: "75%", 
        borderRadius: 10,
        spacing: 5,
        hoverOffset: 15,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#78716c",
          padding: 25,
          usePointStyle: true,
          pointStyle: "circle",
          font: { size: 12, weight: "600" },
        },
      },
      tooltip: {

        backgroundColor: "#111111",
        titleColor: "#f97316",
        bodyColor: "#fff",
        borderColor: "rgba(249, 115, 22, 0.2)", 
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        callbacks: {
          label: (context) => ` ₹${context.raw.toLocaleString()}`,
        },
      },
    },
    maintainAspectRatio: false,
    animation: {
      animateScale: true,
      animateRotate: true,
      duration: 2000, 
    },
  };

  return (
    <Card title="Spending Breakdown" icon="📊">
      <div className="h-[320px] flex justify-center items-center mt-4 relative">
        {totalExpense > 0 ? (
          <>
            <Doughnut data={data} options={options} />

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-10">
              <span className="text-stone-500 text-[10px] uppercase font-black tracking-[2px]">Total Spent</span>
              <span className="text-white text-3xl font-black">₹{totalExpense.toLocaleString()}</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-stone-500 italic">

            <div className="w-20 h-20 rounded-full bg-white/[0.02] flex items-center justify-center mb-4 border border-white/[0.05] text-2xl">
                📉
            </div>
            <p className="text-sm font-medium tracking-wide">No data in the vault.</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ExpenseChart;