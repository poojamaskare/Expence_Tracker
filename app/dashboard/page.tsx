"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseTable from "@/components/ExpenseTable";
import type { Expense } from "@/lib/db/schema";

export default function DashboardPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch("/api/expenses");
      if (response.ok) {
        const data = await response.json();
        setExpenses(data);
      }
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (expense: {
    amount: string;
    category: string;
    description: string;
  }) => {
    try {
      const response = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense),
      });

      if (response.ok) {
        await fetchExpenses();
      }
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  const handleEditExpense = async (expense: {
    amount: string;
    category: string;
    description: string;
  }) => {
    if (!editingExpense) return;

    try {
      const response = await fetch(`/api/expenses/${editingExpense.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense),
      });

      if (response.ok) {
        await fetchExpenses();
        setEditingExpense(null);
      }
    } catch (error) {
      console.error("Error updating expense:", error);
    }
  };

  const handleDeleteExpense = async (id: number) => {
    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        await fetchExpenses();
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Track and manage your expenses efficiently
          </p>
        </div>

        <div className="mb-8">
          {editingExpense ? (
            <div className="relative">
              <ExpenseForm
                onSubmit={handleEditExpense}
                initialData={{
                  amount: editingExpense.amount,
                  category: editingExpense.category,
                  description: editingExpense.description || "",
                }}
                isEditing={true}
              />
              <button
                onClick={handleCancelEdit}
                className="mt-4 px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel Edit
              </button>
            </div>
          ) : (
            <ExpenseForm onSubmit={handleAddExpense} />
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your Expenses
          </h2>
          {loading ? (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <p className="text-gray-500">Loading expenses...</p>
            </div>
          ) : (
            <ExpenseTable
              expenses={expenses}
              onEdit={setEditingExpense}
              onDelete={handleDeleteExpense}
            />
          )}
        </div>
      </main>
    </div>
  );
}
