import Small_card_structure from "./Small_card_structure";


function Small_cards_combo({balance,income,expense,netIncome,incomeCount,expenseCount,savingsRate}) {
  const cards = [
    {
      label: "Total Balance",
      amount: Number(balance),
      description: `Savings rate: ${savingsRate.toFixed(2)}%`,
      tone: "default",
    },
    {
      label: "Total Income",
      amount: Number(income),
      description: `${incomeCount} transactions`,
      tone: "positive",
    },
    {
      label: "Total Expenses",
      amount: Number(expense),
      description: `${expenseCount} transactions`,
      tone: "negative",
    },
    {
      label: "This Month Net",
      amount: Number(netIncome),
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
