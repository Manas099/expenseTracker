
import React, { useEffect, useState } from "react";
import { Plus, Wallet as WalletIcon, TrendingUp, PiggyBank } from "lucide-react";

const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Other",
];

const getMonthKey = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

const formatRupees = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const Wallet = () => {
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions") || "[]");
  });

  const [budgets, setBudgets] = useState(() => {
    return JSON.parse(localStorage.getItem("budgets") || "{}");
  });

  const [dialogOpen, setDialogOpen] = useState(false);

  const monthKey = getMonthKey();
  const currentBudget = budgets[monthKey] || {
    monthly: 0,
    categories: {},
  };

  const [monthlyInput, setMonthlyInput] = useState("");
  const [categoryInputs, setCategoryInputs] = useState({});

  useEffect(() => {
    const updateTransactions = () => {
      setTransactions(
        JSON.parse(localStorage.getItem("transactions") || "[]")
      );
    };

    window.addEventListener("storage", updateTransactions);
    return () => window.removeEventListener("storage", updateTransactions);
  }, []);

  const monthlyTransactions = transactions.filter((tx) => {
    if (!tx.date) return false;
    return tx.date.startsWith(monthKey);
  });

  const totalSpent = monthlyTransactions
    .filter((tx) => tx.type === "Debit" || Number(tx.amount) < 0)
    .reduce((sum, tx) => sum + Math.abs(Number(tx.amount) || 0), 0);

  const monthlyLimit = Number(currentBudget.monthly) || 0;
  const remaining = monthlyLimit - totalSpent;
  const progress = monthlyLimit
    ? Math.min((totalSpent / monthlyLimit) * 100, 100)
    : 0;

  const categorySpending = CATEGORIES.map((category) => {
    const spent = monthlyTransactions
      .filter(
        (tx) =>
          (tx.type === "Debit" || Number(tx.amount) < 0) &&
          tx.category === category
      )
      .reduce((sum, tx) => sum + Math.abs(Number(tx.amount) || 0), 0);

    const limit = Number(currentBudget.categories?.[category]) || 0;

    return {
      name: category,
      spent,
      limit,
      remaining: limit - spent,
      progress: limit ? Math.min((spent / limit) * 100, 100) : 0,
    };
  });

  const openBudgetDialog = () => {
    setMonthlyInput(currentBudget.monthly || "");
    setCategoryInputs(currentBudget.categories || {});
    setDialogOpen(true);
  };

  const saveBudget = (e) => {
    e.preventDefault();

    const updatedBudgets = {
      ...budgets,
      [monthKey]: {
        monthly: Number(monthlyInput) || 0,
        categories: Object.fromEntries(
          CATEGORIES.map((category) => [
            category,
            Number(categoryInputs[category]) || 0,
          ])
        ),
      },
    };

    setBudgets(updatedBudgets);
    localStorage.setItem("budgets", JSON.stringify(updatedBudgets));
    setDialogOpen(false);
  };

  const cardClass =
    "bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5 shadow-sm";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white">

      {/* Header */}
      <div className="flex justify-between items-center bg-white dark:bg-slate-800 h-16 px-5 shadow-md">
        <h1 className="text-xl font-semibold">Wallet & Budgets</h1>

        <button
          onClick={openBudgetDialog}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus size={18} />
          Add Budget
        </button>
      </div>

      <div className="p-5 space-y-6">

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <div className={cardClass}>
            <div className="flex justify-between">
              <p className="text-gray-500 dark:text-gray-400">Monthly Budget</p>
              <WalletIcon className="text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold mt-3">
              {formatRupees(monthlyLimit)}
            </h2>
          </div>

          <div className={cardClass}>
            <div className="flex justify-between">
              <p className="text-gray-500 dark:text-gray-400">Total Spent</p>
              <TrendingUp className="text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-red-500 mt-3">
              {formatRupees(totalSpent)}
            </h2>
          </div>

          <div className={cardClass}>
            <div className="flex justify-between">
              <p className="text-gray-500 dark:text-gray-400">Remaining Budget</p>
              <PiggyBank className="text-green-500" />
            </div>
            <h2 className={`text-2xl font-bold mt-3 ${
              remaining < 0 ? "text-red-500" : "text-green-500"
            }`}>
              {formatRupees(remaining)}
            </h2>
          </div>

        </div>

        {/* Monthly Budget Progress */}
        <div className={cardClass}>
          <h2 className="text-lg font-semibold">Monthly Budget Overview</h2>

          <div className="flex justify-between mt-5 mb-2 text-sm">
            <span className="text-gray-500 dark:text-gray-400">
              {formatRupees(totalSpent)} spent
            </span>
            <span>{formatRupees(monthlyLimit)} budget</span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
            <div
              className={`h-3 rounded-full ${
                progress >= 100 ? "bg-red-500" : "bg-blue-500"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className={`mt-3 text-sm ${
            totalSpent > monthlyLimit && monthlyLimit > 0
              ? "text-red-500"
              : "text-gray-500 dark:text-gray-400"
          }`}>
            {monthlyLimit === 0
              ? "Set a monthly budget to start tracking your spending."
              : totalSpent > monthlyLimit
                ? `You exceeded your budget by ${formatRupees(totalSpent - monthlyLimit)}.`
                : `${progress.toFixed(1)}% of your monthly budget used.`}
          </p>
        </div>

        {/* Category Budgets */}
        <div className={cardClass}>
          <h2 className="text-lg font-semibold mb-5">
            Category-wise Budgets
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categorySpending.map((item) => (
              <div key={item.name} className="space-y-2">

                <div className="flex justify-between items-center">
                  <h3 className="font-medium">{item.name}</h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formatRupees(item.spent)} / {formatRupees(item.limit)}
                  </span>
                </div>

                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full ${
                      item.limit > 0 && item.spent > item.limit
                        ? "bg-red-500"
                        : "bg-blue-500"
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

                <p className={`text-xs ${
                  item.limit > 0 && item.spent > item.limit
                    ? "text-red-500"
                    : "text-gray-500 dark:text-gray-400"
                }`}>
                  {item.limit === 0
                    ? "No category budget set"
                    : item.spent > item.limit
                      ? `Exceeded by ${formatRupees(item.spent - item.limit)}`
                      : `${formatRupees(item.remaining)} remaining`}
                </p>

              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Budget Dialog */}
      {dialogOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <h2 className="text-xl font-semibold mb-5">
              Set Your Budget
            </h2>

            <form onSubmit={saveBudget} className="space-y-5">

              <div>
                <label className="block text-sm mb-2">
                  Monthly Budget (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={monthlyInput}
                  onChange={(e) => setMonthlyInput(e.target.value)}
                  placeholder="Enter monthly budget"
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 outline-none"
                />
              </div>

              <div>
                <h3 className="font-semibold mb-3">
                  Category-wise Budget (₹)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CATEGORIES.map((category) => (
                    <div key={category}>
                      <label className="block text-sm mb-2">
                        {category}
                      </label>

                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={categoryInputs[category] ?? ""}
                        onChange={(e) =>
                          setCategoryInputs((prev) => ({
                            ...prev,
                            [category]: e.target.value,
                          }))
                        }
                        placeholder="Enter limit"
                        className="w-full p-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Save Budget
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Wallet;
