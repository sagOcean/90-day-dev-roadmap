function Small_card_structure({ label, amount, description }) {
  return (
    <>
      <div className="flex flex-col gap-3 h-3rem w-2rem p-4 border border-gray-200">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold">{amount}</p>
        <p className="text-sm">{description}</p>
      </div>
    </>
  );
}

export default Small_card_structure;
