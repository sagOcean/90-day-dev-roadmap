import Desc_dashboard from "./dashboard/Desc_dashboard";


function Analytics_tab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <Desc_dashboard
        heading="Analytics"
        description="Spending breakdown and financial insights"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:col-span-4">
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 min-h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-slate-900">Top Spending Categories</h2>
            <span className="text-xs text-slate-500">All-time</span>
          </div>
          <div className="flex-1 grid place-items-center text-sm text-slate-400">
            No expense data yet
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 min-h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-slate-900">Financial Insights</h2>
            <span className="text-xs text-slate-500">Summary metrics</span>
          </div>
          <div className="flex-1 grid place-items-center text-sm text-slate-400">
            Add transactions to see insights
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics_tab;