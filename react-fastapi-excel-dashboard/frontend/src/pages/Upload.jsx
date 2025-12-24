import { useState } from 'react'

export default function Upload() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    if (!file) return
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: form })
      if (!res.ok) throw new Error(await res.text())
      const json = await res.json()
      setResult(json)
      setError('')
    } catch (e) {
      setError(String(e))
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h3>Upload Excel</h3>
        <form onSubmit={submit}>
          <input type="file" accept=".xlsx,.xls" onChange={e => setFile(e.target.files[0])} />
          <button type="submit" style={{ marginLeft: 8 }}>Upload</button>
        </form>
        {error && <p style={{ color: '#ff6961' }}>{error}</p>}
        {result && (
          <div style={{ marginTop: 12 }}>
            <p><strong>Filename:</strong> {result.filename}</p>
            <p><strong>Sheets:</strong> {result.sheets.join(', ')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
