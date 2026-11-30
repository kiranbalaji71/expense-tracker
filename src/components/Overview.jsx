function Overview({ balance, totalExpenses, onAddIncome, onExpense }) {
  return (
    <>
      <div className="summary-card wallet-card">
        <div className="card-heading">
          <h2>
            Wallet Balance: <span className="green">₹{balance.toFixed(2)}</span>
          </h2>
        </div>

        <button className="income-button" type="button" onClick={onAddIncome}>
          + Add Income
        </button>
      </div>

      <div className="summary-card expense-card">
        <div className="card-heading">
          <h2>
            Expenses: <span className="red">₹{totalExpenses.toFixed(2)}</span>
          </h2>
        </div>
        <button className="expense-button" type="button" onClick={onExpense}>
          + Add Expense
        </button>
      </div>
    </>
  );
}

export default Overview;
