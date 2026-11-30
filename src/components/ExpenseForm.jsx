import { useState } from "react";

import { CATEGORIES } from "../constants";

function ExpenseForm({ initialExpense, onSubmit }) {
  const [title, setTitle] = useState(initialExpense?.title || "");

  const [price, setPrice] = useState(initialExpense?.price?.toString() || "");

  const [category, setCategory] = useState(initialExpense?.category || "");

  const [date, setDate] = useState(initialExpense?.date || "");

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      title,
      price: Number(price),
      category,
      date,
    });
  };

  return (
    <>
      <h2>{initialExpense ? "Edit Expense" : "Add Expense"}</h2>

      <form onSubmit={handleSubmit} className="expense-form">
        <label htmlFor="expense-title">Title</label>
        <input
          id="expense-title"
          name="title"
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <label htmlFor="expense-price">Price</label>
        <input
          id="expense-price"
          name="price"
          type="number"
          placeholder="Expense Amount"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          required
        />

        <label htmlFor="expense-category">Category</label>
        <select
          id="expense-category"
          name="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
        >
          <option value="">Select Category</option>

          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label htmlFor="expense-date">Date</label>
        <input
          id="expense-date"
          name="date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />

        <button type="submit" className="primary-button">
          {initialExpense ? "Update Expense" : "Add Expense"}
        </button>
      </form>
    </>
  );
}

export default ExpenseForm;
