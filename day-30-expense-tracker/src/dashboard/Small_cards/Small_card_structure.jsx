function Small_card_structure({ label, amount, description, tone = "default" }) {
  const toneClass =
    tone === "positive"
      ? "text-[#111827]"
      : tone === "negative"
      ? "text-red-500"
      : "text-[#111827]";

  return (
    <div className="bg-[#ffffff] dark:bg-[#151E2E]  rounded-xl border border-[#E5E7EB] dark:border-[#253247] shadow-xs p-5 flex flex-col gap-1.5">
      <p className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8] uppercase tracking-wide">{label}</p>
      <p className={`text-2xl font-bold  dark:text-[#f1f589] ${toneClass}`}>{amount}</p>
      <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{description}</p>
    </div>
  );
}

export default Small_card_structure;
