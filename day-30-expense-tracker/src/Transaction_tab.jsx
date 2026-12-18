import Desc_dashboard from "./dashboard/Desc_dashboard";
import Small_cards_combo from "./dashboard/Small_cards/Small_cards_combo";

import { useState } from "react";

function Transaction_tab() {
  const [text, setText] = useState("");
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <Desc_dashboard
        heading="Transactions"
        description="Search, filter, and manage all entries"
      />
      <Small_cards_combo />

      <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3">
          <input
            id="my-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search description or notes..."
            className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
          <select className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
            <option value="all">All Categories</option>
          </select>
          <input
            type="month"
            title="Filter by month"
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
          <button className="px-3 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer">
            Reset
          </button>
        </div>

        <div className="py-10 text-center text-sm text-slate-400 border-t border-slate-100">
          No transactions found.
        </div>
      </div>
    </div>
  );
}

export default Transaction_tab;



