import { useState } from "react";



function Desc_dashboard({ heading, description, onAddTransaction }) {

  const [isActive,setIsActive] = useState(false);

  return (
    <header className="lg:col-span-4 flex flex-wrap justify-between items-center gap-4 mb-1">
      <div>
        <h1 className="text-2xl font-bold dark:text-white text-slate-900">{heading}</h1>
        <p className="text-sm text-slate-500 ">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer">
          ⬇ Export CSV
        </button>
        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer">
          ⬆ Import CSV
        </button>
        <button 
        onClick={onAddTransaction}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer">
          + Add Transaction
        </button>

        
      </div>
    </header>
  );
}

export default Desc_dashboard;