
import React, { useContext } from "react";
import { Line } from "react-chartjs-2";
import { AppContext } from "../../context/AppContext";
import Card from "../ui/Card"; 
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const BalanceChart = () => {
  const { transactions } = useContext(AppContext);

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const monthlyBalance = months.map((_, idx) => {
    const income = transactions
      .filter((t) => new Date(t.date).getMonth() === idx && t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions
      .filter((t) => new Date(t.date).getMonth() === idx && t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
    return income - expense;
  });

  const data = {
    labels: months,
    datasets: [
      {
        label: "Net Balance",
        data: monthlyBalance,
     
        borderColor: "#f97316", 
        fill: false, 
        backgroundColor: "transparent",
        pointBackgroundColor: "#f97316",
        tension: 0.4,

        pointBorderColor: "#050505", 
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { 
      legend: { display: false },
      tooltip: {
        enabled: true,
      
        backgroundColor: "#111111",
        titleColor: "#f97316", 
        bodyColor: "#fff",
        borderColor: "rgba(249, 115, 22, 0.2)", 
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
      }
    },
    scales: {
      x: { 
        ticks: { color: "#78716c" }, 
        grid: { display: false } 
      },
      y: { 
        ticks: { color: "#78716c", callback: (v) => `₹${v}` }, 
        grid: { color: "rgba(255, 255, 255, 0.03)" } 
      },
    },
  };

  return (
    <Card title="Balance Trend" className="w-full">
      <div className="h-[300px] mt-4">
        <Line data={data} options={options} />
      </div>
    </Card>
  );
};

export default BalanceChart;