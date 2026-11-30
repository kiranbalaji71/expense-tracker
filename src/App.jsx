import { useEffect, useMemo, useState } from "react";
import Overview from "./components/Overview";
import ExpenseList from "./components/ExpenseList";
import { ExpensePieChart, ExpenseBarChart } from "./components/Charts";
import Modal from "./components/Modal";
import IncomeForm from "./components/IncomeForm";
import ExpenseForm from "./components/ExpenseForm";

import "./App.css";

function App() {
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("walletBalance");
    return saved === null ? 5000 : Number(saved);
  });

  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses") || "[]");
    } catch {
      return [];
    }
  });

  const [totalExpenses, setTotalExpenses] = useState(() =>
    expenses.reduce((total, expense) => total + Number(expense.price), 0),
  );

  const [modalType, setModalType] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("walletBalance", String(balance));
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("totalExpenses", String(totalExpenses));
  }, [totalExpenses]);

  const categoryData = useMemo(() => {
    const summary = {};

    expenses.forEach((expense) => {
      summary[expense.category] =
        (summary[expense.category] || 0) + Number(expense.price);
    });

    return Object.entries(summary).map(([name, value]) => ({
      name,
      value,
    }));
  }, [expenses]);

  const addIncome = (amount) => {
    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Please enter a valid income amount");
      return false;
    }

    setBalance((previous) => previous + amount);
    setModalType(null);

    return true;
  };

  const saveExpense = (expenseData) => {
    const { title, price, category, date } = expenseData;

    if (
      !title.trim() ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !category ||
      !date
    ) {
      alert("Please fill in all required fields");
      return false;
    }

    if (editingExpense) {
      const difference = price - Number(editingExpense.price);

      setTotalExpenses((previous) => previous + difference);

      setExpenses((previous) =>
        previous.map((expense) =>
          expense.id === editingExpense.id
            ? {
                ...expense,
                title: title.trim(),
                price,
                category,
                date,
              }
            : expense,
        ),
      );
    } else {
      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        price,
        category,
        date,
      };

      setExpenses((previous) => [...previous, newExpense]);
      setTotalExpenses((previous) => previous + price);
    }

    setModalType(null);
    setEditingExpense(null);

    return true;
  };

  const deleteExpense = (id) => {
    const expense = expenses.find((item) => item.id === id);

    if (!expense) return;

    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    setExpenses((previous) => previous.filter((item) => item.id !== id));

    setTotalExpenses((previous) => previous - Number(expense.price));
  };

  const openAddIncome = () => {
    setEditingExpense(null);
    setModalType("income");
  };

  const openAddExpense = () => {
    setEditingExpense(null);
    setModalType("expense");
  };

  const openEditExpense = (expense) => {
    setEditingExpense(expense);
    setModalType("expense");
  };

  const closeModal = () => {
    setModalType(null);
    setEditingExpense(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Expense Tracker</h1>
      </header>

      <main className="dashboard">
        <Overview
          balance={balance}
          totalExpenses={totalExpenses}
          onAddIncome={openAddIncome}
          onExpense={openAddExpense}
        />

        <ExpensePieChart categoryData={categoryData} />

        <ExpenseList
          expenses={expenses}
          onAddExpense={openAddExpense}
          onEditExpense={openEditExpense}
          onDeleteExpense={deleteExpense}
        />

        <ExpenseBarChart categoryData={categoryData} />
      </main>

      {modalType && (
        <Modal onClose={closeModal}>
          {modalType === "income" ? (
            <IncomeForm onSubmit={addIncome} />
          ) : (
            <ExpenseForm
              initialExpense={editingExpense}
              onSubmit={saveExpense}
              onCancel={closeModal}
            />
          )}
        </Modal>
      )}
    </div>
  );
}

export default App;
