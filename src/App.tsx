import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './hooks'
import { fetchInventory, updatePartStock } from './features/inventorySlice'
import type { Part, Transaction } from './types'
import './App.css'

function App() {
  const { parts: inventory, transactions, status, error } = useAppSelector((state) => state.inventory)
  const dispatch = useAppDispatch()

  // 1. Initial Fetch
  useEffect(() => {
    dispatch(fetchInventory())
  }, [dispatch])

  // 2. Real-time Sync (Polling every 3 seconds)
  // This makes sure your phone and computer "line up" automatically
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(fetchInventory())
    }, 3000)
    return () => clearInterval(interval)
  }, [dispatch])

  const totalParts = inventory.length
  const lowStockCount = inventory.filter((p: Part) => p.status === 'Low').length
  const outOfStockCount = inventory.filter((p: Part) => p.status === 'Out').length

  if (status === 'loading' && inventory.length === 0) {
    return <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#64748b' }}>
      <h1>⚙️ Connecting...</h1>
    </div>
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>⚙️ Factory Line <small style={{ fontSize: '0.4em', verticalAlign: 'middle', opacity: 0.6 }}>PART-TRACK PRO</small></h1>
          <p style={{ color: '#64748b', margin: 0 }}>InterEx Group • Advanced Sync System</p>
        </div>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Total SKUs</span>
            <span className="stat-value">{totalParts}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Low Stock</span>
            <span className="stat-value" style={{ color: '#fbbf24' }}>{lowStockCount}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Out of Stock</span>
            <span className="stat-value" style={{ color: '#f87171' }}>{outOfStockCount}</span>
          </div>
        </div>
      </header>

      {error && <div style={{ background: 'rgba(248, 113, 113, 0.1)', color: '#f87171', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #f87171' }}>
        ⚠️ Network Error: {error}. Check if your computer server is running.
      </div>}

      <main className="dashboard-container" style={{ opacity: status === 'loading' ? 0.7 : 1, transition: 'opacity 0.2s' }}>
        {inventory.map((part: Part) => (
          <div key={part.id} className="part-card">
            <span className={`status-badge status-${part.status}`}>
              {part.status}
            </span>
            <h3>{part.name}</h3>
            <p className="stock-info">
              Part IDs: <code>#{part.id.toString().padStart(4, '0')}</code><br />
              Current Stock: <b>{part.stockLevel}</b> units<br />
              <small>Safety Threshold: <b>{part.minThreshold}</b></small>
            </p>

            <div className="card-actions">
              <button
                className="secondary"
                onClick={() => dispatch(updatePartStock({ id: part.id, amount: 1 }))}
              >
                + Restock
              </button>
              <button
                className="primary"
                onClick={() => dispatch(updatePartStock({ id: part.id, amount: -1 }))}
                disabled={part.stockLevel === 0}
              >
                - Use Part
              </button>
            </div>
          </div>
        ))}
      </main>

      <section style={{ marginTop: '3rem' }}>
        <h2 style={{ fontSize: '1.2rem', color: '#94a3b8', borderBottom: '1px solid #1e293b', paddingBottom: '0.5rem' }}>
          📋 Recent Material Movements (Cloud Sync Enabled)
        </h2>
        <div className="table-container" style={{ background: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', overflow: 'hidden' }}>
          {transactions.length === 0 ? (
            <p style={{ padding: '1rem', color: '#64748b' }}>No movements logged in current session.</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead style={{ background: '#1e293b', color: '#94a3b8' }}>
                <tr>
                  <th style={{ padding: '0.75rem' }}>Time</th>
                  <th style={{ padding: '0.75rem' }}>Action</th>
                  <th style={{ padding: '0.75rem' }}>Part</th>
                  <th style={{ padding: '0.75rem' }}>Qty</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t: Transaction) => (
                  <tr key={t.id} style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ padding: '0.75rem', color: '#64748b' }}>{t.timestamp}</td>
                    <td style={{ padding: '0.75rem' }}>
                      <span style={{ color: t.type === 'RESTOCK' ? '#4ade80' : '#f87171', fontWeight: 600 }}>
                        {t.type}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem' }}>{t.partName}</td>
                    <td style={{ padding: '0.75rem' }}>{t.amount} units</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <footer style={{ marginTop: '4rem', textAlign: 'center', opacity: 0.3, fontSize: '0.8rem' }}>
        &copy; 2026 InterEx Group Manufacturing Systems • Active Sync v3.0
      </footer>
    </div>
  )
}

export default App
