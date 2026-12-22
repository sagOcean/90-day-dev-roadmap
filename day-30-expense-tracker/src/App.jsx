

import './App.css'
import { useState } from 'react';

import Dashboard from './dashboard/Dashboard'
import Sidebar from './Sidebar';
import Transaction_tab from './Transaction_tab'
import Budget_tab from './Budget_tab';
import Analytics_tab from './Analytics_tab';
import Desc_dashboard from './dashboard/Desc_dashboard';
import Add_transaction from './add_transaction';

function App() {
  const [tab, setActiveTab] = useState("dashboard");
  const [showLayout, setShowLayout] = useState(false);
  const [balance,setBalance]=useState(0);
  const [income, totalIncome] = useState(0);
  const [expense,setExpense]=useState(0);
  const netIncome = income - expense;
  const [incomeCount,setIncomeCount]=useState(0);
  const[expenseCount, setExpenseCount]=useState(0);
  const savingsRate = income > 0
  ? ((income - expense) / income) * 100
  : 0; 

  const [transactions,setTransactions] = useState([]);

  function handleTransaction(data){
    const newTransaction={
      id:Date.now(),
      ...data
    }
    setTransactions(prev=>[...prev,newTransaction])

    if(data.type==="income"){
      setBalance(prev=> prev + Number(data.amount))
      totalIncome(prev=> prev+ Number(data.amount))
      setIncomeCount(prev=>prev+1)
    }

    else if(data.type==="expense"){
      setBalance(prev=> prev-Number(data.amount))
      setExpense(prev => prev+ Number(data.amount))
      setExpenseCount(prev=>prev+1)
    }


    
    
  }
  
  

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr] bg-[#F9FAFB] dark:bg-[#080D19] dark:text-white text-slate-900">
      <Sidebar activeTab={tab} setActiveTab={setActiveTab} />

      <main className="p-6 md:px-8 md:py-7 max-w-[1280px] w-full mx-auto">
        {tab === "dashboard" && <Dashboard balance={balance} income={income} expense={expense} netIncome={netIncome} incomeCount = {incomeCount} expenseCount={expenseCount} savingsRate={savingsRate} transactions={transactions} onAddTransaction={()=>setShowLayout(true)} />}
        {tab === "transaction" && <Transaction_tab balance={balance} income={income} expense={expense} netIncome={netIncome} savingsRate={savingsRate} onAddTransaction={()=>setShowLayout(true)} />}
        {tab === "budgets" && <Budget_tab onAddTransaction={()=>setShowLayout(true)} />}
        {tab === "analytics" && <Analytics_tab onAddTransaction={()=>setShowLayout(true)} />}
        {showLayout &&(
          <Add_transaction
          onSave={handleTransaction}
          
          onClose={()=>setShowLayout(false)}/>

        )}
      </main>
    </div>
  );
}

export default App
