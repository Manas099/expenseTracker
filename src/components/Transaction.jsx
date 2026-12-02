
import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddTransactionDialog } from "./Popup/Addtrans";

const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Other",
];

export default function Transaction() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => {
      const updatedTransactions = [newTx, ...prev];

      localStorage.setItem(
        "transactions",
        JSON.stringify(updatedTransactions)
      );

      console.log("Transactions:", updatedTransactions);
      return updatedTransactions;
    });
  };

  // Filter transactions by category and description
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesCategory =
      selectedCategory === "all" ||
      transaction.category === selectedCategory;

    const matchesSearch = transaction.description
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center bg-white dark:bg-slate-800 text-gray-900 dark:text-white h-16 shadow-md">
        <div className="pl-5 text-xl font-semibold">
          <h1>Transactions</h1>
        </div>

        <div className="p-4">
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Transaction
          </Button>

          <AddTransactionDialog
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onAdd={handleAddTransaction}
          />
        </div>
      </div>

      {/* Search and Category Filter */}
      <div className="flex flex-wrap items-center gap-3 p-5">
        <input
          type="text"
          placeholder="Search description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-64 h-10 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-400 px-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full sm:w-64 h-10 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories</option>

          {CATEGORIES.map((category) => (
            <option
              key={category}
              value={category}
              className="bg-white text-gray-900"
            >
              {category}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setSelectedCategory("all");
            setSearchTerm("");
          }}
          className="h-10 px-4 rounded-lg border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
        >
          Reset Filters
        </button>
      </div>

      {/* Transaction Table */}
      <div className="px-5 sm:px-10 pt-3 w-full overflow-x-auto">
        <table className="w-full min-w-[650px] table-fixed border-collapse bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-slate-700 rounded-lg">

          <thead className="bg-gray-100 dark:bg-slate-700">
            <tr className="border-b border-gray-200 dark:border-slate-600">
              <th className="py-3 px-4 text-sm font-medium">Date</th>
              <th className="py-3 px-4 text-sm font-medium">Description</th>
              <th className="py-3 px-4 text-sm font-medium">Category</th>
              <th className="py-3 px-4 text-sm font-medium">Amount</th>
              <th className="py-3 px-4 text-sm font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="text-center text-gray-800 dark:text-gray-200"
                >
                  <td className="py-3 px-4">{transaction.date}</td>

                  <td className="py-3 px-4 break-words">
                    {transaction.description}
                  </td>

                  <td className="py-3 px-4">
                    {transaction.category}
                  </td>

                  <td
                    className={`py-3 px-4 font-medium ${
                      transaction.type === "Credit"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {transaction.type === "Credit" ? "+" : "-"}₹
                    {Math.abs(Number(transaction.amount)).toLocaleString("en-IN")}
                  </td>

                  <td className="py-3 px-4">
                    <div className="flex justify-center gap-3">
                      <button
                        className="cursor-pointer text-gray-700 dark:text-gray-200 hover:text-blue-500"
                        onClick={() => console.log("Edit:", transaction)}
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        className="cursor-pointer text-gray-700 dark:text-gray-200 hover:text-red-500"
                        onClick={() => console.log("Delete:", transaction)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="py-8 text-center text-gray-500 dark:text-gray-400"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </p>
      </div>
    </>
  );
}
