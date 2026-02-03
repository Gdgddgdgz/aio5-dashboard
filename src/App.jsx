import { useState } from 'react'
import InventoryCard from './components/InventoryCard'
import VendorCard from './components/VendorCard'
import DemandForecast from './components/DemandForecast'
import './App.css' // We might not need this if we put everything in index.css, but vite creates it. I'll empty it or ignore it.

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">AIO5 <span className="logo-accent">Supply</span></div>
        <nav>
          <span className="user-profile">Hello, Admin</span>
        </nav>
      </header>

      <main className="dashboard-grid">
        <section className="top-row">
          <InventoryCard />
          <VendorCard />
        </section>

        <section className="bottom-row">
          <DemandForecast />
        </section>
      </main>
    </div>
  )
}

export default App
