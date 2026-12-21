function Add_transaction({onClose}) {
  return (
    <>
      <div className="fixed inset-0 z-50 items-center justify-center bg-black/40">
        <div className="w-full max-w-xl rounded-2xl bg-white p-7">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Add transaction</h2>
            <button onClick={onClose} >X</button>
          </div>
          <div className="mt-6 flex justify-between gap-5">
            <button className="border w-full h-10 border-gray-400 rounded-[10px]">income</button>
            <button className="border w-full h-10 border-gray-400 rounded-[10px] ">expense</button>
          </div>
          <div className="mt-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <label>Amount</label>
                <input type="number" className="border border-gray-400 h-10 p-5 rounded-[10px]" />
              </div>

              <div className="flex flex-col gap-3">
                <label>Date</label>
                <input type="date" className="border border-gray-400 h-10 p-5 rounded-[7px] " />
              </div>

              <div className="flex flex-col gap-3 col-span-2">
                <label>Category</label>
                <select className="h-10 border rounded-[7px] border-gray-400 p-5 ">
                  <option>Food & Dining</option>
                  <option>Food & Dining</option>
                  <option>Food & Dining</option>
                </select>
              </div>
                <div className="flex flex-col col-span-2">
                  <label>Description</label>
                  <input type="text" className="border border-gray-400 w-full h-10 rounded-[10px] p-5 " />
                </div>
                <div className="flex flex-col col-span-2">
                  <label>Notes (optional)</label>
                  <textarea className="border border-gray-400 rounded-[10px] " />
                </div>
              <div className="mt-6 flex justify-end gap-4 col-span-2">
                <button className="border border-gray-400 h-10 w-40 rounded-[10px] ">Cancel</button>
                <button className="border border-gray-400 h-10 w-40 rounded-[10px] bg-purple-700 text-white ">Save Transaction</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Add_transaction;
