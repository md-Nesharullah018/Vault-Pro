export const calculateInsights = (transactions) => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);
  
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
  
    const balance = income - expense;
    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;
  
    return {
      totalIncome: income,
      totalExpense: expense,
      currentBalance: balance,
      savingsRate: savingsRate.toFixed(1),
    };
  };