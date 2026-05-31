import React from "react";
import ExpensesOutput from "../components/ExpenseOutput/ExpenseOutput";    


const RecentExpenses = () => {              
   return (
       <ExpensesOutput periodName="Last 7 days" />
   );
}

export default RecentExpenses;