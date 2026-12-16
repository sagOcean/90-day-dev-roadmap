function Medium_card_structure({heading,right_label,empty_state}) {
  return (
    <>
    <div className="lg:col-span-2 p-6 rounded-xl border border-gray-200 h-100">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">
            {heading}
        </h1>
        <span className="text-sm">
            {right_label}
        </span>
      </div>
      <p className="text-base">
        {empty_state}
      </p>
    </div>
    </>
  );
}

export default Medium_card_structure;
