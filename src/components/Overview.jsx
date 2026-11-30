import { FiCreditCard, FiTrendingUp } from "react-icons/fi";
import { FaWallet } from "react-icons/fa";

function Overview({ balance, totalExpenses, transactionCount, onAddIncome }) {
  return (
    <section className="overview">
      <div className="summary-card wallet-card">
        <div className="card-heading">
          <FaWallet size={24} />
          <h2>Wallet Balance</h2>
        </div>

        <h2>Wallet Balance: ${balance.toFixed(2)}</h2>

        <button type="button" onClick={onAddIncome}>
          + Add Income
        </button>
      </div>

      <div className="summary-card expense-card">
        <div className="card-heading">
          <FiCreditCard size={24} />
          <h2>Total Expenses</h2>
        </div>

        <h2>${totalExpenses.toFixed(2)}</h2>
        <p>{transactionCount} transactions</p>
      </div>

      <div className="summary-card">
        <div className="card-heading">
          <FiTrendingUp size={24} />
          <h2>Available Balance</h2>
        </div>

        <h2>${balance.toFixed(2)}</h2>
      </div>
    </section>
  );
}

export default Overview;
