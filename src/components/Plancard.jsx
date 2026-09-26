function PlanCard({ plan, price, duration }) {
  return (
    <div className="plan-card">
      <h2>{plan}</h2>
      <h3>₹{price}</h3>
      <p>{duration}</p>

      <button>Join Now</button>
    </div>
  );
}

export default PlanCard;