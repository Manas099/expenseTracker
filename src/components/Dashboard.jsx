
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
];

const formatRupees = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const Dashboard = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // Read transactions whenever the dashboard is opened
  useEffect(() => {
    const updateTransactions = () => {
      const saved = localStorage.getItem("transactions");
      setTransactions(saved ? JSON.parse(saved) : []);
    };

    window.addEventListener("storage", updateTransactions);

    return () => {
      window.removeEventListener("storage", updateTransactions);
    };
  }, []);

  // Calculate income and expenses
  const income = transactions.reduce(
    (total, tx) =>
      tx.type === "Credit"
        ? total + Math.abs(Number(tx.amount) || 0)
        : total,
    0
  );

  const expenses = transactions.reduce(
    (total, tx) =>
      tx.type === "Debit"
        ? total + Math.abs(Number(tx.amount) || 0)
        : total,
    0
  );

  const balance = income - expenses;

  // Prepare monthly bar chart data
  const monthlyData = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const month = date.getMonth();
    const year = date.getFullYear();

    const monthTransactions = transactions.filter((tx) => {
      if (!tx.date) return false;

      const txDate = new Date(`${tx.date}T00:00:00`);

      return (
        !Number.isNaN(txDate.getTime()) &&
        txDate.getMonth() === month &&
        txDate.getFullYear() === year
      );
    });

    const monthlyIncome = monthTransactions
      .filter((tx) => tx.type === "Credit")
      .reduce(
        (sum, tx) => sum + Math.abs(Number(tx.amount) || 0),
        0
      );

    const monthlyExpenses = monthTransactions
      .filter((tx) => tx.type === "Debit")
      .reduce(
        (sum, tx) => sum + Math.abs(Number(tx.amount) || 0),
        0
      );

    monthlyData.push({
      month: date.toLocaleString("en-IN", { month: "short" }),
      Income: monthlyIncome,
      Expenses: monthlyExpenses,
    });
  }

  // Prepare pie chart data by expense category
  const categoryTotals = {};

  transactions
    .filter((tx) => tx.type === "Debit")
    .forEach((tx) => {
      const category = tx.category || "Other";
      categoryTotals[category] =
        (categoryTotals[category] || 0) +
        Math.abs(Number(tx.amount) || 0);
    });

  const pieData = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  return (
    <div className="min-h-screen text-gray-900 dark:text-white">

      {/* Dashboard Header */}
      <div className="pl-5 flex items-center text-xl font-semibold bg-white dark:bg-slate-800 h-16 shadow-md">
        <h1>Dashboard</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5">

        <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400">Total Balance</p>
          <h2 className="text-2xl font-bold mt-3">
            {formatRupees(balance)}
          </h2>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400">Income</p>
          <h2 className="text-2xl font-bold text-green-600 mt-3">
            +{formatRupees(income)}
          </h2>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400">Expenses</p>
          <h2 className="text-2xl font-bold text-red-500 mt-3">
            -{formatRupees(expenses)}
          </h2>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400">Monthly Savings</p>
          <h2 className="text-2xl font-bold mt-3">
            {formatRupees(
              monthlyData[monthlyData.length - 1].Income -
              monthlyData[monthlyData.length - 1].Expenses
            )}
          </h2>
        </div>

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 px-5 pb-8">

        {/* Bar Chart */}
        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">

          <h2 className="text-lg font-semibold mb-1">
            Income vs Expenses
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
            Monthly transaction comparison
          </p>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#64748b"
                  opacity={0.25}
                />

                <XAxis
                  dataKey="month"
                  tick={{ fill: "#94a3b8" }}
                />

                <YAxis
                  tickFormatter={(value) => `₹${value}`}
                  tick={{ fill: "#94a3b8" }}
                />

                <Tooltip
                  formatter={(value) => formatRupees(value)}
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />

                <Legend />

                <Bar
                  dataKey="Income"
                  fill="#10B981"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="Expenses"
                  fill="#EF4444"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-5 shadow-sm">

          <h2 className="text-lg font-semibold mb-1">
            Expenses by Category
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
            Category-wise spending distribution
          </p>

          <div className="h-80">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    innerRadius={55}
                    paddingAngle={3}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatRupees(value)}
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                No expense data available yet.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
