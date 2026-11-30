import { useState } from "react";

function IncomeForm({ onSubmit }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const success = onSubmit(Number(amount));

    if (success) {
      setAmount("");
    }
  };

  return (
    <>
      <h2>Add Income</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="income-amount">Income Amount</label>

        <input
          id="income-amount"
          type="number"
          placeholder="Income Amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />

        <button type="submit" className="primary-button">
          Add Balance
        </button>
      </form>
    </>
  );
}

export default IncomeForm;
