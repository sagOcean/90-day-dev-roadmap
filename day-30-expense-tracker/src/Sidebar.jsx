


function Sidebar({setActiveTab}) {
  

  return (
    <>
      <div className="flex flex-col gap-5 h-screen">
        <div className="logo flex flex-col gap-1">
          <h3 className="text-3xl font-bold">ledgerflow</h3>
          <p>personal finance</p>
        </div>

        <div className="main_buttons flex flex-col gap-1.5">
          <button
            
            onClick={() => setActiveTab("dashboard")}
            className="bg-blue-500 px-6 py-2 text-white font-semibold"
          >
            dashboard
          </button>
          <button
            
            onClick={() => setActiveTab("transaction")}
            className="bg-blue-500 px-6 py-2 text-white font-semibold"
          >
            transactions
          </button>
          <button 
          onClick={()=>setActiveTab("budgets")}
          className="bg-blue-500 px-6 py-2 text-white font-semibold">
            budgets
          </button>
          <button
          onClick={()=>setActiveTab("analytics")} 
          className="bg-blue-500 px-6 py-2 text-white font-semibold">
            analytics
          </button>
        </div>
        <div className="flex flex-col gap-1.5 mt-auto">
          <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
            currency
          </button>
          <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
            dark mode
          </button>
          <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
            reset all date
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
