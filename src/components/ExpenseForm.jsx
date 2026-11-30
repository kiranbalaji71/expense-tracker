import { useState } from "react";
import { CATEGORIES } from "../constants";

function ExpenseForm({ initialExpense, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialExpense?.title || "");
  const [price, setPrice] = useState(initialExpense?.price?.toString() || "");
  const [category, setCategory] = useState(initialExpense?.category || "");
  const [date, setDate] = useState(initialExpense?.date || "");

  const handleSubmit = (event) => {
    event.preventDefault();

    const expensePrice = Number(price);

    if (!title.trim() || expensePrice <= 0 || !category || !date) {
      return;
    }

    onSubmit({
      title: title.trim(),
      price: expensePrice,
      category,
      date,
    });
  };

  return (
    <>
      <h2>{initialExpense ? "Edit Expense" : "Add Expense"}</h2>

      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-field">
          <input
            id="expense-title"
            name="title"
            type="text"
            placeholder="Title"
            aria-label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <input
            id="expense-price"
            name="price"
            type="number"
            placeholder="Price"
            aria-label="Price"
            min="0.01"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <select
            id="expense-category"
            name="category"
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>

            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <input
            id="expense-date"
            name="date"
            type="date"
            aria-label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="modal-actions">
          <button type="submit" className="primary-button">
            {initialExpense ? "Update Expense" : "Add Expense"}
          </button>

          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </>
  );
}

export default ExpenseForm;
