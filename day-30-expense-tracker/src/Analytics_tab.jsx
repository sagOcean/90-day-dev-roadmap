import Desc_dashboard from "./dashboard/Desc_dashboard";


function Analytics_tab({onAddTransaction}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <Desc_dashboard
        heading="Analytics"
        description="Spending breakdown and financial insights"
        onAddTransaction={onAddTransaction}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:col-span-4">
        <div className="bg-white dark:bg-[#151E2E]  rounded-xl border border-slate-200 shadow-xs p-6 min-h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-[#111827] dark:text-[#F1F5F9]">Top Spending Categories</h2>
            <span className="text-xs text-[#6B7280] dark:text-[#94A3B8] ">All-time</span>
          </div>
          <div className="flex-1 grid place-items-center text-sm text-slate-400">
            No expense data yet
          </div>
        </div>
        <div className="bg-white dark:bg-[#151E2E] rounded-xl border border-slate-200 shadow-xs p-6 min-h-[300px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-[#111827] dark:text-[#F1F5F9]">Financial Insights</h2>
            <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Summary metrics</span>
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