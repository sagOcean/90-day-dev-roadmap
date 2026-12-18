function Budget_header({ heading, description }) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4">
      <div>
        <h2 className="text-base font-semibold text-slate-900">{heading}</h2>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer">
        + Set Budget
      </button>
    </div>
  );
}

export default Budget_header;