import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const useTransactions = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useTransactions must be used within an AppProvider");
  }


  return {
    transactions: context.transactions,
    setTransactions: context.setTransactions,
    filter: context.filter,
    setFilter: context.setFilter,
    role: context.role,
    setRole: context.setRole,
    addTransaction: context.addTransaction,
    
    totalBalance: context.transactions.reduce((acc, t) => 
      t.type === 'income' ? acc + t.amount : acc - t.amount, 0
    )
  };
};

export default useTransactions;