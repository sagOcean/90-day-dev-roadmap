
import { useState } from "react";

function Sidebar({ activeTab, setActiveTab }) {

  const [darkMode,setDarkMode] = useState(false);

  function toggleTheme(){
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  }


  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "transaction", label: "Transactions", icon: "💳" },
    { id: "budgets", label: "Budgets", icon: "🎯" },
    { id: "analytics", label: "Analytics", icon: "📈" },
  ];

  return (
    <aside className="bg-white dark:bg-[#111827] border-r border-slate-200 px-4 py-6 flex flex-col gap-6 md:min-h-screen">
      <div className="flex items-center gap-3 px-2">
        <div className="w-9 h-9 rounded-[10px] bg-indigo-600 text-white grid place-items-center font-bold text-sm shrink-0">
          LF
        </div>
        <div>
          <div className="font-bold text-base leading-tight text-[#111827] dark:text-[#F1F5F9] ">LedgerFlow</div>
          <div className="text-xs text-slate-500">Personal Finance</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-left transition-colors cursor-pointer ${
                isActive
                  ? "bg-indigo-600/10 text-indigo-600 font-semibold"
                  : "text-slate-500 font-medium hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 pt-4 flex flex-col gap-2.5">
        <div className="flex flex-col gap-1">
          <label htmlFor="currencySelect" className="text-xs text-slate-500 font-medium">
            Currency
          </label>
          <select
            id="currencySelect"
            defaultValue="USD"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="NPR">NPR (रू)</option>
            <option value="INR">INR (₹)</option>
            <option value="JPY">JPY (¥)</option>
          </select>
        </div>

        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer text-left"
        onClick={toggleTheme}>
          {darkMode?<><span>🌙</span> Dark Mode</> :<> <span>☀️</span> Light Mode</>}
          
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors cursor-pointer text-left">
          <span>🗑️</span> Reset All Data
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
