

import './App.css'
import { useState } from 'react';

import Dashboard from './dashboard/Dashboard'
import Sidebar from './Sidebar';
import Transaction_tab from './Transaction_tab'
import Budget_tab from './Budget_tab';
import Analytics_tab from './Analytics_tab';

function App() {
  
  const [tab,setActiveTab] = useState("dashboard");
  

  return (
    <>
     <div className="grid md:grid-cols-[17%_83%] px-8 gap-8">
      <Sidebar setActiveTab={setActiveTab}></Sidebar>

      {tab === "dashboard" && <Dashboard />}
      {tab === "transaction" && <Transaction_tab />}
      {tab==="budgets" && <Budget_tab/> }
      {tab==="analytics" &&<Analytics_tab/> }
     </div>
      
    </>
  )
}

export default App
