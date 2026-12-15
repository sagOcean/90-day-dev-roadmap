import Month_net from './Month_net'
import Total_balance from './Total_balance'
import Total_expense from './Total_expenses'
import Total_income from './Total_income'
import Cash_flow from './Cash_flow'
import Expense_breakdown from './Expense_breakdown'




function Dashboard(){
    return <>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3'>

    <Month_net></Month_net>
    <Total_balance></Total_balance>
    <Total_expense></Total_expense>
    <Total_income></Total_income>
    <Cash_flow></Cash_flow>
    <Expense_breakdown></Expense_breakdown>
    </div>
    
    </>
}

export default Dashboard;