import Recent_transaction from "./Recent_transaction";
import Small_card_structure from "./Small_cards/Small_card_structure";
import Medium_card_structure from "./Medium cards/Medium_card_structure";
import Desc_dashboard from "./Desc_dashboard";
import Sidebar from "../Sidebar";
import Small_cards_combo from "./Small_cards/Small_cards_combo";

import { useState } from "react";

function Dashboard() {
  // for small cards
  const small_card_labels = [
    "Total balance",
    "Total income",
    "Total expenses",
    "This month net",
  ];
  const amounts = ["$0.00", "$0.00", "$0.00", "$0.00"];
  const descriptions = [
    "savings rate:0%",
    "0 transactions",
    "0 transactions",
    "2026-12",
  ];

  

  // for medium cards
  const headings = ["Expense breakdown", "Monthly cashflow"];
  const right_labels = ["By category", "Income vs expenses(6 months)"];

  return (
    <>
      <>
        
        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 px-4 py-2">
          <Desc_dashboard heading="Dashboard" description="overview of your income, expense and savings"></Desc_dashboard>

          {/* small cards */}

          <Small_cards_combo/>

          {/* small cards finish */}

          {/* medium cards start */}
          <Medium_card_structure
            heading={headings[0]}
            right_label={right_labels[0]}
          ></Medium_card_structure>
          <Medium_card_structure
            heading={headings[1]}
            right_label={right_labels[1]}
          ></Medium_card_structure>

          {/* medium cards finish  */}

          <Recent_transaction></Recent_transaction>
        </div>
      </>
    </>
  );
}

export default Dashboard;
