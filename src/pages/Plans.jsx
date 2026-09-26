import PlanCard from "../components/PlanCard";

function Plans() {
  const plans = [
    {
      plan: "Basic",
      price: 999,
      duration: "1 Month",
    },
    {
      plan: "Standard",
      price: 2499,
      duration: "3 Months",
    },
    {
      plan: "Premium",
      price: 4499,
      duration: "6 Months",
    },
    {
      plan: "Annual",
      price: 7999,
      duration: "12 Months",
    },
  ];

  return (
    <div className="plans-container">
      <h1>Membership Plans</h1>

      <div className="plans-grid">
        {plans.map((plan) => (
          <PlanCard
            key={plan.plan}
            plan={plan.plan}
            price={plan.price}
            duration={plan.duration}
          />
        ))}
      </div>
    </div>
  );
}

export default Plans;