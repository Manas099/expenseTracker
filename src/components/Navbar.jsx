
import React from "react";
import { Search, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/Themecontext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center justify-between gap-6 p-4 bg-blue-400 dark:bg-slate-800 text-white">
      <div className="flex items-center gap-3">
        <img
          className="h-12 w-12 rounded-full object-cover"
          src="https://plus.unsplash.com/premium_photo-1668902224113-cdfdbd4bde52?w=600&auto=format&fit=crop&q=60"
          alt="Expense Flow Logo"
        />

        <h1 className="font-semibold text-lg">Expense Flow</h1>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-white/20 transition"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        <div className="flex items-center justify-center h-9 w-9 rounded-full bg-white/20">
          <h2>MS</h2>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
