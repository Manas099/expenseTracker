
import React from "react";
import { LayoutDashboard, ScanLine, Wallet } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = ({ isOpen, onClose }) => {
  const linkClass =
    "flex items-center gap-3 px-5 py-4 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors";

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 top-[80px] z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed top-[80px] bottom-0 left-0 z-50 w-64
        bg-white dark:bg-slate-800 text-gray-800 dark:text-white
        border-r border-gray-200 dark:border-slate-700
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:static md:translate-x-0 md:shrink-0`}
      >
        <nav className="pt-5">
          <Link
            to="/dashboard"
            onClick={onClose}
            className={linkClass}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/transaction"
            onClick={onClose}
            className={linkClass}
          >
            <ScanLine size={20} />
            <span>Transactions</span>
          </Link>

          <Link
            to="/wallet"
            onClick={onClose}
            className={linkClass}
          >
            <Wallet size={20} />
            <span>Wallet</span>
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
