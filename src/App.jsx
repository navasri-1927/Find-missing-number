import React from "react";

function App() {
  const numbers = [1, 2, 4, 6, 8, 10]; // missing: 3,5,7,9
  const start = 1;
  const end = 10;

  // Find missing numbers
  const missingNumbers = [];
  for (let i = start; i <= end; i++) {
    if (!numbers.includes(i)) {
      missingNumbers.push(i);
    }
  }

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Find Missing Numbers in a Range</h2>

      <p><strong>Given Array:</strong> {numbers.join(", ")}</p>
      <p><strong>Range:</strong> {start} - {end}</p>
      <p><strong>Missing Numbers:</strong> {missingNumbers.join(", ")}</p>
    </div>
  );
}

export default App;
