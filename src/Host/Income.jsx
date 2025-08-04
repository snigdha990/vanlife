import React from "react";

const incomeRecords = [
  { id: 1, date: "2025-07-28", amount: 120, vanName: "Modest Explorer" },
  { id: 2, date: "2025-07-27", amount: 80, vanName: "Beach Bum" },
  { id: 3, date: "2025-07-26", amount: 100, vanName: "Reliable Red" },
];

export default function Income() {
  return (
    <div className="income">
      <h1>Income Records</h1>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Van</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {incomeRecords.map((record) => (
            <tr key={record.id}>
              <td>{record.date}</td>
              <td>{record.vanName}</td>
              <td>${record.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
