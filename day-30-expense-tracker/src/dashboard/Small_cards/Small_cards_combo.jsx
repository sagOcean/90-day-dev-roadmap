import Small_card_structure from "./Small_card_structure";


function Small_cards_combo() {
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
  return (
    <>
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
    </>
  );
}

export default Small_cards_combo;
