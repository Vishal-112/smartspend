import React from "react";

export default function Transactions() {
  return (
    <div>
      <h1>💳 Transactions</h1>
      <table border="1" cellPadding="10" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>28 Aug</td>
            <td>Coffee</td>
            <td>-120</td>
          </tr>
          <tr>
            <td>27 Aug</td>
            <td>Freelance Work</td>
            <td>+5000</td>
          </tr>
          <tr>
            <td>25 Aug</td>
            <td>Groceries</td>
            <td>-2200</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
