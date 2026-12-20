function Budget_header({ heading, description }) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4">
      <div>
        <h2 className="text-base font-semibold text-[#111827] dark:text-[#F1F5F9] ">{heading}</h2>
        <p className="text-sm text-[#6B7280] dark:text-[#94A3B8] ">{description}</p>
      </div>
      <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer">
        + Set Budget
      </button>
    </div>
  );
}

export default Budget_header;