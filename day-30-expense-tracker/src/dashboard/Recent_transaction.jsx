function Recent_transaction() {
  return (
    <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-slate-900">Recent Transactions</h2>
        <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer">
          View all →
        </button>
      </div>
      <div className="py-8 text-center text-sm text-slate-400">
        No transactions yet. Click "+ Add Transaction" to get started.
      </div>
    </div>
  );
}

export default Recent_transaction;