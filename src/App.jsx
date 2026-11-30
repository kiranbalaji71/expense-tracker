import { useEffect, useMemo, useState } from "react";
import Overview from "./components/Overview";
import ExpenseList from "./components/ExpenseList";
import { ExpensePieChart, ExpenseBarChart } from "./components/Charts";
import Modal from "./components/Modal";
import IncomeForm from "./components/IncomeForm";
import ExpenseForm from "./components/ExpenseForm";

import "./App.css";
const INITIAL_BALANCE = 5000;

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses") || "[]");
    } catch {
      return [];
    }
  });

  const [income, setIncome] = useState(() => {
    const saved = localStorage.getItem("totalIncome");
    return saved === null ? 0 : Number(saved);
  });

  const [modalType, setModalType] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);

  const totalExpenses = useMemo(() => {
    return expenses.reduce(
      (total, expense) => total + Number(expense.price),
      0,
    );
  }, [expenses]);

  const balance = INITIAL_BALANCE + income - totalExpenses;

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("totalIncome", String(income));
  }, [income]);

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
    const incomeAmount = Number(amount);

    if (!Number.isFinite(incomeAmount) || incomeAmount <= 0) {
      alert("Please enter a valid income amount");
      return false;
    }

    setIncome((previous) => previous + incomeAmount);
    setModalType(null);

    return true;
  };

  const saveExpense = (expenseData) => {
    const { title, price, category, date } = expenseData;

    if (
      !title.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !category ||
      !date
    ) {
      alert("Please fill in all required fields");
      return false;
    }

    const expensePrice = Number(price);

    if (editingExpense) {
      setExpenses((previous) =>
        previous.map((expense) =>
          expense.id === editingExpense.id
            ? {
                ...expense,
                title: title.trim(),
                price: expensePrice,
                category,
                date,
              }
            : expense,
        ),
      );
    } else {
      const newExpense = {
        id: crypto.randomUUID(),
        title: title.trim(),
        price: expensePrice,
        category,
        date,
      };

      setExpenses((previous) => [...previous, newExpense]);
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
