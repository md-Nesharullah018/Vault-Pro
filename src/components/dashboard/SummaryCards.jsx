import React from "react";
import useTransactions from "../../hooks/useTransactions";
import { calculateInsights } from "../../utils/calculateInsights";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";

const SummaryCards = () => {

  const { transactions } = useTransactions();

  const { totalIncome, totalExpense, currentBalance } = calculateInsights(transactions);


  const cardData = [
    { 
      title: "Balance", 
      value: currentBalance, 
      color: "text-indigo-400", 
      icon: "💰" 
    },
    { 
      title: "Income", 
      value: totalIncome, 
      color: "text-green-400", 
      icon: "📈" 
    },
    { 
      title: "Expenses", 
      value: totalExpense, 
      color: "text-red-400", 
      icon: "📉" 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cardData.map((card, i) => (
        <Card 
          key={card.title} 
          title={card.title} 
          icon={card.icon} 
          delay={i * 0.1}
        >
          <div className="mt-2">
            <h2 className={`text-3xl font-bold ${card.color}`}>

              {formatCurrency(card.value)}
            </h2>
  
            <div className="mt-4 h-[4px] w-full bg-gray-800 rounded-full overflow-hidden">
               <div 
                className={`h-full opacity-50 ${card.color.replace('text', 'bg')}`} 
                style={{ width: '70%' }}
               ></div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SummaryCards;