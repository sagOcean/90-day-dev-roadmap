function Budget_Card({ header, spending, remaining }) {
  return (
    <div className="flex flex-col bg-slate-50 border border-slate-200 rounded-xl p-4 gap-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-slate-900">{header}</h3>
        <span className="text-xs text-slate-500">{spending}</span>
      </div>
      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full w-0 bg-indigo-600 rounded-full" />
      </div>
      <p className="text-xs font-medium text-emerald-600">{remaining}</p>
    </div>
  );
}

export default Budget_Card;