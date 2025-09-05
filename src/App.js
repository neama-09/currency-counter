import React, { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState({});

  const countCurrency = () => {
    let amt = parseInt(amount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid positive amount.");
      return;
    }

    let notes = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
    let noteCounter = {};

    for (let i = 0; i < notes.length; i++) {
      if (amt >= notes[i]) {
        noteCounter[notes[i]] = Math.floor(amt / notes[i]);
        amt = amt % notes[i];
      }
    }
    setResult(noteCounter);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>💰 Currency Counter</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button
          onClick={countCurrency}
          style={{ padding: "8px 15px", cursor: "pointer" }}
        >
          Count
        </button>
      </div>

      <div>
        <h3>Breakdown:</h3>
        {Object.keys(result).length === 0 ? (
          <p>No result yet</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {Object.entries(result).map(([note, count]) => (
              <li key={note}>
                ₹{note} - {count}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
