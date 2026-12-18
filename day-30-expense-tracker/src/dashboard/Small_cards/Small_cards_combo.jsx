import Small_card_structure from "./Small_card_structure";


function Small_cards_combo() {
  const cards = [
    {
      label: "Total Balance",
      amount: "$0.00",
      description: "Savings rate: 0%",
      tone: "default",
    },
    {
      label: "Total Income",
      amount: "$0.00",
      description: "0 transactions",
      tone: "positive",
    },
    {
      label: "Total Expenses",
      amount: "$0.00",
      description: "0 transactions",
      tone: "negative",
    },
    {
      label: "This Month Net",
      amount: "$0.00",
      description: "Current month",
      tone: "default",
    },
  ];

  return (
    <>
      {cards.map((card) => (
        <Small_card_structure
          key={card.label}
          label={card.label}
          amount={card.amount}
          description={card.description}
          tone={card.tone}
        />
      ))}
    </>
  );
}

export default Small_cards_combo;
