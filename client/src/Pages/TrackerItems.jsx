import React, { useEffect, useState } from "react";
export default function ExpenseItem({ amount }) {
  const [color, setColor] = useState(true);
  useEffect(() => {
    if (amount.type === "expense") setColor(false);
  }, []);
  return (
    <>
      <li className="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <strong>{amount.title}</strong> - {amount.category}
        </div>
        {/* <span className="badge bg-primary rounded-pill" style={{backgroundColor:"red"}}>₹ {amount.amount}</span> */}
        <span
          className="p-1 rounded-pill"
          style={{ backgroundColor: color ? "lightgreen" : "red" }}
        >
          ₹ {amount.amount}
        </span>
      </li>
    </>
  );
}
