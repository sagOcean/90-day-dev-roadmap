function Recent_transaction({ transactions }) {
  return (
    <div className="lg:col-span-4 bg-white p-6 rounded-xl bg-[#FFFFFF] dark:bg-[#151E2E] border border-[#E5E7EB] dark:border-[#253247] shadow-xs">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-[#111827] dark:text-[#F1F5F9] ">
          Recent Transactions
        </h2>
        <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer">
          View all →
        </button>
      </div>
      <div className="py-8 text-center text-sm text-slate-400 flex flex-col gap-3 ">
        {transactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          transactions.map((transaction) => (
            // Your transaction card
            <div
              key={transaction.id}
              className="flex justify-between items-center  border rounded-xl p-4"
            >
              {transaction.type === "income" ?<><div>
                <h3 className="text-green-500 font-semibold text-xl">{transaction.description}</h3>
                <p>{transaction.category}</p>
              </div></>:<><div>
                <h3 className="text-red-500 font-semibold text-xl">{transaction.description}</h3>
                <p>{transaction.category}</p>
              </div></>}
              

              

              
                {transaction.type === "income" ? <p className="text-green-500">+${transaction.amount}</p> :<p className="text-red-500">-$
                {transaction.amount}</p> }
              
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Recent_transaction;
