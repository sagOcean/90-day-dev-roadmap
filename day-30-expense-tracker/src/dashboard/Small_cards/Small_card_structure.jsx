function Small_card_structure({ label, amount, description, tone = "default" }) {
  const toneClass =
    tone === "positive"
      ? "text-emerald-500"
      : tone === "negative"
      ? "text-red-500"
      : "text-slate-900";

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col gap-1.5">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
      <p className={`text-2xl font-bold ${toneClass}`}>{amount}</p>
      <p className="text-xs text-slate-400">{description}</p>
    </div>
  );
}

export default Small_card_structure;
