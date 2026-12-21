import Desc_dashboard from './dashboard/Desc_dashboard'
import Budget_header from './Budget_header';
import Budget_Card from './Budget_card';


function Budget_tab({onAddTransaction}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <Desc_dashboard
        heading="Budgets"
        description="Track monthly spending limits by category"
        onAddTransaction={onAddTransaction}
      />

      <div className="flex flex-col lg:col-span-4 bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 shadow-xs p-6 gap-6">
        <Budget_header
          heading="Monthly Category Budgets"
          description="Set spending limits per expense category for the current month"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Budget_Card header="Food & Dining" spending="$0.00 / $200.00" remaining="$200.00 remaining" />
          <Budget_Card header="Transportation" spending="$0.00 / $150.00" remaining="$150.00 remaining" />
          <Budget_Card header="Utilities" spending="$0.00 / $120.00" remaining="$120.00 remaining" />
          <Budget_Card header="Entertainment" spending="$0.00 / $100.00" remaining="$100.00 remaining" />
        </div>
      </div>
    </div>
  );
}

export default Budget_tab;