

import './App.css'
import { useState } from 'react';

import Dashboard from './dashboard/Dashboard'
import Sidebar from './Sidebar';
import Transaction_tab from './Transaction_tab'
import Budget_tab from './Budget_tab';
import Analytics_tab from './Analytics_tab';

function App() {
  const [tab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr] bg-[#F9FAFB] dark:bg-[#080D19] dark:text-white text-slate-900">
      <Sidebar activeTab={tab} setActiveTab={setActiveTab} />

      <main className="p-6 md:px-8 md:py-7 max-w-[1280px] w-full mx-auto">
        {tab === "dashboard" && <Dashboard />}
        {tab === "transaction" && <Transaction_tab />}
        {tab === "budgets" && <Budget_tab />}
        {tab === "analytics" && <Analytics_tab />}
      </main>
    </div>
  );
}

export default App
