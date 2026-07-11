import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddExpense() {
  const navigate = useNavigate();

  const [expense, setExpense] = useState({
    name: "",
    amount: "",
    category: "",
    date: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingExpenses =
      JSON.parse(localStorage.getItem("expenses")) || [];

    existingExpenses.push(expense);

    localStorage.setItem(
      "expenses",
      JSON.stringify(existingExpenses)
    );

    alert("Expense Added Successfully!");

    navigate("/expense-history");
  };

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Expense Name"
          value={expense.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={expense.amount}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="category"
          value={expense.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Groceries">Groceries</option>
          <option value="Electricity">Electricity</option>
          <option value="Medical">Medical</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Others">Others</option>
        </select>

        <br /><br />

        <input
          type="date"
          name="date"
          value={expense.date}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Save Expense
        </button>

      </form>
    </div>
  );
}

export default AddExpense;