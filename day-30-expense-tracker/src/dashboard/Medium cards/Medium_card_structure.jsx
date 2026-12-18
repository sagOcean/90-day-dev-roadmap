function Medium_card_structure({ heading, right_label, empty_state = "No data yet" }) {
  return (
    <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-xs min-h-[300px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-slate-900">{heading}</h2>
        <span className="text-xs text-slate-500">{right_label}</span>
      </div>
      <div className="flex-1 grid place-items-center text-sm text-slate-400">
        {empty_state}
      </div>
    </div>
  );
}

export default Medium_card_structure;
