import Recent_transaction from "./Recent_transaction";
import Small_card_structure from "./Small_cards/Small_card_structure";
import Medium_card_structure from "./Medium cards/Medium_card_structure";
import Desc_dashboard from "./Desc_dashboard";
import Sidebar from "../Sidebar";
import Small_cards_combo from "./Small_cards/Small_cards_combo";
import { useState } from "react";
import Add_transaction from "../add_transaction";

function Dashboard({onAddTransaction,balance,income,expense,netIncome,incomeCount,expenseCount,savingsRate,transactions}) {
  
  
  // for small cards
  // const small_card_labels = [
  //   "Total balance",
  //   "Total income",
  //   "Total expenses",
  //   "This month net",
  // ];
  // const amounts = ["$0.00", "$0.00", "$0.00", "$0.00"];
  // const descriptions = [
  //   "savings rate:0%",
  //   "0 transactions",
  //   "0 transactions",
  //   "2026-12",
  // ];

  

  // for medium cards
  // const headings = ["Expense breakdown", "Monthly cashflow"];
  // const right_labels = ["By category", "Income vs expenses(6 months)"];


   

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <Desc_dashboard
        heading="Dashboard"
        description="Overview of your income, expenses, and savings"
        onAddTransaction={onAddTransaction}
        
      />

      <Small_cards_combo balance={balance} income={income} expense={expense} netIncome={netIncome} incomeCount={incomeCount} expenseCount={expenseCount} savingsRate={savingsRate} />

      <Medium_card_structure
        heading="Expense Breakdown"
        right_label="By category"
        empty_state="Add expenses to see your category breakdown"
      />
      <Medium_card_structure
        heading="Monthly Cash Flow"
        right_label="Income vs Expenses (Last 6 months)"
        empty_state="Add transactions to see monthly cash flow"
      />

      <Recent_transaction transactions={transactions} />
      
    </div>
  );
}

export default Dashboard;
