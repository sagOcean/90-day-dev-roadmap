function Medium_card_structure({ heading, right_label, empty_state = "No data yet" }) {
  return (
    <div className="lg:col-span-2 bg-[#ffffff] dark:bg-[#151E2E] p-6 rounded-xl border border-slate-200 dark:border-[#253247] shadow-xs min-h-[300px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-[#111827] dark:text-[#F1F5F9]">{heading}</h2>
        <span className="text-xs text-[#6B7280] dark:text-[#94A3B8] ">{right_label}</span>
      </div>
      <div className="flex-1 grid place-items-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
        {empty_state}
      </div>
    </div>
  );
}

export default Medium_card_structure;
