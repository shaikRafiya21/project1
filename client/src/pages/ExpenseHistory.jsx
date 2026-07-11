import React from "react";
import { useNavigate } from "react-router-dom";

function ExpenseHistory() {
  const navigate = useNavigate();

  const expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];

  return (
    <div className="container">

      <button onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <h2>Expense History</h2>

      {expenses.length === 0 ? (
        <p>No Expenses Added Yet</p>
      ) : (
        expenses.map((expense, index) => (
          <div key={index} className="card">
            <h3>{expense.name}</h3>
            <p>Amount: ₹{expense.amount}</p>
            <p>Category: {expense.category}</p>
            <p>Date: {expense.date}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default ExpenseHistory;