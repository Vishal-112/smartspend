import React from 'react'
import { Link } from 'react-router-dom'
i
export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">FinMate</h2>
      <ul>
        <li><Link to="/">🏠 Dashboard</Link></li>
        <li><Link to="page/transactions">💳 Transactions</Link></li>
        <li><Link to="/cashflow">📊 Cashflow</Link></li>
        <li><Link to="/goals">🎯 Goals</Link></li>
        <li><Link to="/settings">⚙️ Settings</Link></li>
      </ul>
    </div>
  )
}
