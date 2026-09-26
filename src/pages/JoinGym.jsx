import { useState } from "react";
import { supabase } from "../supabaseClient";

function JoinGym() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("");
  const [age, setAge] = useState("");

  const plans = [
    { name: "Basic", price: 999, duration: "1 Month" },
    { name: "Standard", price: 2499, duration: "3 Months" },
    { name: "Premium", price: 4499, duration: "6 Months" },
    { name: "Annual", price: 7999, duration: "12 Months" },
  ];

  const selectedPlan = plans.find((item) => item.name === plan);

  const handleJoin = async () => {
  if (!name || !email || !plan || !age) {
    alert("Please fill all the details.");
    return;
  }

  const selectedPlan = plans.find((item) => item.name === plan);

  const { error } = await supabase
    .from("memberships")
    .insert([
      {
        name: name,
        email: email,
        age: Number(age),
        plan: selectedPlan.name,
        price: selectedPlan.price,
        duration: selectedPlan.duration,
      },
    ]);

  if (error) {
    console.error(error);
    alert("Failed to register membership!");
    return;
  }

  alert("Membership registered successfully!");

  setName("");
  setEmail("");
  setAge("");
  setPlan("");
};

  return (
    <div className="join-page">
      <div className="join-card">
        <h1>Join Our Gym</h1>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label>Membership Plan</label>

        <select
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
        >
          <option value="">Select Membership Plan</option>

          {plans.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name} - ₹{item.price}
            </option>
          ))}
        </select>

        <button onClick={handleJoin}>
          Join Gym
        </button>

        {name && plan && (
          <div className="membership-preview">
            <h2>Membership Summary</h2>

            <p>
              👤 <strong>Name:</strong> {name}
            </p>

            <p>
              📧 <strong>Email:</strong> {email}
            </p>

            <p>
              🎂 <strong>Age:</strong> {age}
            </p>

            <p>
              💪 <strong>Plan:</strong> {selectedPlan.name}
            </p>

            <p>
              💰 <strong>Price:</strong> ₹{selectedPlan.price}
            </p>

            <p>
              📅 <strong>Duration:</strong> {selectedPlan.duration}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default JoinGym;