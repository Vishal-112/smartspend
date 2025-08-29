import React from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Routes, Route } from 'react-router-dom'

// Import your pages
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Cashflow from './pages/Cashflow'
import Goals from './pages/Goals'
import Settings from './pages/setting.jsx'

export default function App() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-area">
        <Topbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/cashflow" element={<Cashflow />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
