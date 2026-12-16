import Recent_transaction from "./Recent_transaction";
import Small_card_structure from "./Small_cards/Small_card_structure";
import Medium_card_structure from "./Medium cards/Medium_card_structure";
import Desc_dashboard from "./Desc_dashboard";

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
      <div className="grid md:grid-cols-[17%_83%] px-8 gap-8">
        <div className="flex flex-col gap-5 h-screen">
          <div className="logo flex flex-col gap-1">
            <h3 className="text-3xl font-bold">ledgerflow</h3>
            <p>personal finance</p>
          </div>

          <div className="main_buttons flex flex-col gap-1.5">
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
              dashboard
            </button>
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
              transactions
            </button>
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
              budgets
            </button>
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">
              analytics
            </button>
          </div>
          <div className="flex flex-col gap-1.5 mt-auto">
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">currency</button>
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">dark mode</button>
            <button className="bg-blue-500 px-6 py-2 text-white font-semibold">reset all date</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 px-4 py-2">
          <Desc_dashboard></Desc_dashboard>

          {/* small cards */}

          <Small_card_structure
            label={small_card_labels[0]}
            amount={amounts[0]}
            description={descriptions[0]}
          ></Small_card_structure>
          <Small_card_structure
            label={small_card_labels[1]}
            amount={amounts[1]}
            description={descriptions[1]}
          ></Small_card_structure>
          <Small_card_structure
            label={small_card_labels[2]}
            amount={amounts[2]}
            description={descriptions[2]}
          ></Small_card_structure>
          <Small_card_structure
            label={small_card_labels[3]}
            amount={amounts[3]}
            description={descriptions[3]}
          ></Small_card_structure>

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
      </div>
    </>
  );
}

export default Dashboard;
