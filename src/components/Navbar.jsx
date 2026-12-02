
import React from "react";
import { Sun, Moon, Menu } from "lucide-react";
import { useTheme } from "../context/Themecontext";

const Navbar = ({ onMenuClick }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-20 w-full flex items-center justify-between gap-3 px-3 sm:px-5 bg-blue-400 dark:bg-slate-800 text-white shadow-md">

      <div className="flex items-center gap-2 sm:gap-3 min-w-0">

        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg hover:bg-white/20"
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>

        <img
          className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover shrink-0"
          src="https://plus.unsplash.com/premium_photo-1668902224113-cdfdbd4bde52?w=600&auto=format&fit=crop&q=60"
          alt="Expense Flow Logo"
        />

        <h1 className="font-semibold text-base sm:text-lg truncate">
          Expense Flow
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">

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
    </header>
  );
};

export default Navbar;
