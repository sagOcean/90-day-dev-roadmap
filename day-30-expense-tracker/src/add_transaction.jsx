import { useState } from "react";

function Add_transaction({ onClose, onSave }) {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [description,setDescription]=useState("")
  const [category,setCategory]=useState("")
  return (
    <>
      <div className="fixed inset-x-100 inset-y-50 z-50 items-center justify-center  ">
        <div className="w-full max-w-xl rounded-2xl bg-white border border-black p-7">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Add transaction</h2>
            <button onClick={onClose}>X</button>
          </div>
          <div className="mt-6 flex justify-between gap-5">
            <button
              onClick={() => setType("income")}
              className={`border w-full h-10 border-gray-400 rounded-[10px] ${
                type === "income"
                  ? "bg-green-500 text-white border-green-500"
                  : "bg-white text-gray-700 hover:bg-green-500 hover:text-white"
              } cursor-pointer`}
            >
              income
            </button>
            <button
              onClick={() => setType("expense")}
              className={`border w-full h-10 border-gray-400 rounded-[10px] ${type === "expense"
      ? "bg-red-500 text-white border-red-500"
      : "bg-white text-gray-700 hover:bg-red-500 hover:text-white"
    } cursor-pointer `}
            >
              expense
            </button>
          </div>
          <div className="mt-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <label>Amount</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                  }}
                  className="border border-gray-400 h-10 p-5 rounded-[10px]"
                />
              </div>

              <div className="flex flex-col gap-3">
                <label>Date</label>
                <input
                  type="date"
                  className="border border-gray-400 h-10 p-5 rounded-[7px] "
                />
              </div>

              <div className="flex flex-col gap-3 col-span-2">
                <label>Category</label>
                {type === "income" && (
                  <select
                  value={category}
                  onChange={(e)=>setCategory(e.target.value)}
                   className="h-10 border rounded-[7px] border-gray-400 p-5 ">
                    <option>salary</option>
                    <option>freelance</option>
                    <option>begging parents</option>
                  </select>
                )}
                {type === "expense" && (
                  <select
                  onChange={(e)=>setCategory(e.target.value)}
                  className="h-10 border rounded-[7px] border-gray-400 p-5 ">
                    <option>canteen food</option>
                    <option>Cricket</option>
                    <option>transportation</option>
                  </select>
                )}
              </div>
              <div className="flex flex-col col-span-2">
                <label>Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e)=>setDescription(e.target.value)}
                  className="border border-gray-400 w-full h-10 rounded-[10px] p-5 "
                />
              </div>
              <div className="flex flex-col col-span-2">
                <label>Notes (optional)</label>
                <textarea className="border border-gray-400 rounded-[10px] " />
              </div>
              <div className="mt-6 flex justify-end gap-4 col-span-2">
                <button className="border border-gray-400 h-10 w-40 rounded-[10px] cursor-pointer">
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!amount || Number(amount) <= 0) return;
                    onSave({
                      amount: Number(amount).toFixed(2),
                      type: type,
                      description: description,
                      category: category,
                    });
                    onClose();
                  }}
                  className="border border-gray-400 h-10 w-40 rounded-[10px] bg-purple-700 text-white cursor-pointer "
                >
                  Save Transaction
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Add_transaction;
