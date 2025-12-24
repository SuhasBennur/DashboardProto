import { useEffect, useState } from 'react'
import { apiGet } from '../api/client'
import DataTable from '../components/DataTable.jsx'
import Charts from '../components/Charts.jsx'

export default function Dashboard() {
  const [sheets, setSheets] = useState([])
  const [selected, setSelected] = useState('')
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const { sheets } = await apiGet('/api/sheets')
        setSheets(sheets)
        setSelected(sheets[0] || '')
      } catch (e) {
        setError(String(e))
      }
    }
    load()
  }, [])

  useEffect(() => {
    if (!selected) return
    setLoading(true)
    apiGet(`/api/data/sheet?sheet=${encodeURIComponent(selected)}`)
      .then(({ rows }) => setRows(rows))
      .catch(e => setError(String(e)))
      .finally(() => setLoading(false))
  }, [selected])

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Sheets</h3>
        <select value={selected} onChange={e => setSelected(e.target.value)}>
          {sheets.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {error && <p style={{ color: '#ff6961' }}>{error}</p>}
      </div>

      <div className="grid">
        <div className="card" style={{ gridColumn: 'span 6' }}>
          <h2>Data table</h2>
          {loading ? <p>Loading...</p> : <DataTable rows={rows} />}
        </div>
        <div className="card" style={{ gridColumn: 'span 6' }}>
          <Charts rows={rows} />
        </div>
      </div>
    </div>
  )
}
