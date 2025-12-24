import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Upload from './pages/Upload.jsx'

export default function App() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '100vh' }}>
      <aside className="card" style={{ borderRadius: 0 }}>
        <h1> Dashboard Proto</h1>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 , fontSize: '25px'}}>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/upload">Upload</NavLink>
        </nav>
      </aside>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </main>
    </div>
  )
}
