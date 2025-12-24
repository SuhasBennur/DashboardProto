export default function DataTable({ rows }) {
  if (!rows?.length) return <p>No data</p>
  const columns = Object.keys(rows[0])
  return (
    <div style={{ maxHeight: '400px', overflowY: 'auto', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col}
                style={{
                  textAlign: 'left',
                  padding: 8,
                  borderBottom: '1px solid #333',
                  position: 'sticky',
                  top: 0,
                  background: '#13152bff' // keeps header visible when scrolling
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map(col => (
                <td key={col} style={{ padding: 8, borderBottom: '1px solid #222' }}>
                  {String(row[col] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
