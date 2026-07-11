import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

const expenses =
  JSON.parse(localStorage.getItem("expenses")) || [];

const totalExpense = expenses.reduce(
  (sum, expense) => sum + Number(expense.amount),
  0
);


  const totalIncome = parseInt(localStorage.getItem("income")) || 0;
  const savings = totalIncome - totalExpense;
  const resetExpenses = () => {
  localStorage.removeItem("expenses");
  alert("New Month Started! Expenses Reset.");
  window.location.reload();
};

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <div className="card">
        <h3>Total Income</h3>
        <p>₹{totalIncome}</p>
      </div>

      <div className="card">
        <h3>Total Expense</h3>
        <p>₹{totalExpense}</p>
      </div>

      <div className="card">
        <h3>Savings</h3>
        <p>₹{savings}</p>
      </div>

      <button onClick={() => navigate("/add-expense")}>
        Add Expense
      </button>

      <button onClick={() => navigate("/expense-history")}>
        View Expenses
      </button>
      <button onClick={resetExpenses}>
  Start New Month
</button>

      <button onClick={() => navigate("/profile")}>
        Profile
      </button>
    </div>
  );
}

export default Dashboard;