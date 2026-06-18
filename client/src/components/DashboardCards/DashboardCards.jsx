function DashboardCards() {

  const cards = [
    {
      title: "Total Income",
      value: "₹50,000"
    },
    {
      title: "Estimated Tax",
      value: "₹5,000"
    },
    {
      title: "Pending Invoices",
      value: "4"
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-5">

      {cards.map((card,index)=>(
        <div
          key={index}
          className="border p-5 rounded-lg shadow"
        >
          <h2 className="font-bold">
            {card.title}
          </h2>

          <p className="text-2xl">
            {card.value}
          </p>

        </div>
      ))}

    </div>
  )
}

export default DashboardCards;