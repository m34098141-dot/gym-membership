import { useState } from "react";
import { supabase } from "../supabaseClient";

function MembershipHistory() {
  const [memberships, setMemberships] = useState([]);

  async function getMemberships() {
    const { data, error } = await supabase
      .from("memberships")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      alert("Failed to retrieve memberships");
      return;
    }

    setMemberships(data);
  }

  return (
    <div className="history-container">
      <h1>Membership History</h1>

      <button
        className="history-button"
        onClick={getMemberships}
      >
        View Memberships
      </button>

      <div className="history-table-wrapper">
        <table className="history-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Plan</th>
              <th>Price</th>
              <th>Duration</th>
            </tr>
          </thead>

          <tbody>
            {memberships.map((membership) => (
              <tr key={membership.id}>
                <td>{membership.name}</td>
                <td>{membership.email}</td>
                <td>{membership.age}</td>
                <td>{membership.plan}</td>
                <td>₹{membership.price}</td>
                <td>{membership.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MembershipHistory;