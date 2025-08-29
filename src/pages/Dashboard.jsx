import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const cards = [
    { title: "💳 Transactions", path: "/transactions", desc: "View and manage your past transactions." },
    { title: "📊 Cashflow", path: "/cashflow", desc: "Track income and expenses with insights." },
    { title: "🎯 Goals", path: "/goals", desc: "Set and monitor your financial goals." },
    { title: "⚙️ Settings", path: "/settings", desc: "Update preferences and notifications." },
  ];

  return (
    <div>
      <h1>🏠 Dashboard</h1>
      <div className="card-container">
        {cards.map((card, index) => (
          <div
            key={index}
            className="card"
            onClick={() => navigate(card.path)}
          >
            <h2>{card.title}</h2>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
