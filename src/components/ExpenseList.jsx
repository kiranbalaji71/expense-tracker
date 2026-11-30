import {
  FiEdit2,
  FiTrash2,
  FiCreditCard,
  FiCoffee,
  FiMapPin,
  FiFilm,
  FiShoppingBag,
  FiFileText,
  FiTag,
} from "react-icons/fi";

const CATEGORY_ICONS = {
  Food: FiCoffee,
  Travel: FiMapPin,
  Entertainment: FiFilm,
  Shopping: FiShoppingBag,
  Bills: FiFileText,
  Other: FiTag,
};

function ExpenseList({ expenses, onAddExpense, onEditExpense, onDeleteExpense }) {
  return (
    <section className="section expense-section">
      <div className="section-heading">
        <h2>Recent Transactions</h2>

        <button
          type="button"
          className="primary-button"
          onClick={onAddExpense}
        >
          + Add Expense
        </button>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <FiCreditCard size={40} />
          <p>No expenses added yet.</p>
        </div>
      ) : (
        <div className="expense-list">
          {[...expenses]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((expense) => {
              const CategoryIcon = CATEGORY_ICONS[expense.category] || FiTag;

              return (
                <div className="expense-item" key={expense.id}>
                  <div className="expense-info">
                    <span className="expense-category-icon">
                      <CategoryIcon />
                    </span>

                    <div>
                      <h3>{expense.title}</h3>
                      <span>
                        {expense.category} · {expense.date}
                      </span>
                    </div>
                  </div>

                  <div className="expense-actions">
                    <strong>-₹{Number(expense.price).toFixed(2)}</strong>

                    <button
                      type="button"
                      className="icon-button edit"
                      aria-label={`Edit ${expense.title}`}
                      onClick={() => onEditExpense(expense)}
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      type="button"
                      className="icon-button delete"
                      aria-label={`Delete ${expense.title}`}
                      onClick={() => onDeleteExpense(expense.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
