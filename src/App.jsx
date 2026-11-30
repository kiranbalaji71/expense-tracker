import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import Overview from "./components/Overview";
import ExpenseList from "./components/ExpenseList";
import Charts from "./components/Charts";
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

  const [modalType, setModalType] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("walletBalance", String(balance));
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const totalExpenses = useMemo(
    () => expenses.reduce((total, expense) => total + Number(expense.price), 0),
    [expenses],
  );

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

      if (difference > balance) {
        alert("Insufficient wallet balance!");
        return false;
      }

      setBalance((previous) => previous - difference);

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
      if (price > balance) {
        alert("Insufficient wallet balance!");
        return false;
      }

      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        price,
        category,
        date,
      };

      setExpenses((previous) => [...previous, newExpense]);
      setBalance((previous) => previous - price);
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

    setBalance((previous) => previous + Number(expense.price));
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
      <Header />

      <main className="dashboard">
        <Overview
          balance={balance}
          totalExpenses={totalExpenses}
          transactionCount={expenses.length}
          onAddIncome={openAddIncome}
        />

        <ExpenseList
          expenses={expenses}
          onAddExpense={openAddExpense}
          onEditExpense={openEditExpense}
          onDeleteExpense={deleteExpense}
        />

        <Charts categoryData={categoryData} />
      </main>

      {modalType && (
        <Modal onClose={closeModal}>
          {modalType === "income" ? (
            <IncomeForm onSubmit={addIncome} />
          ) : (
            <ExpenseForm initialExpense={editingExpense} onSubmit={saveExpense} />
          )}
        </Modal>
      )}
    </div>
  );
}

export default App;
