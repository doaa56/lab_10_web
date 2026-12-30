import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL

export default function App() {
  const [health, setHealth] = useState(null)
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch(`${API}/api/health`).then(r => r.json()).then(setHealth).catch(() => setHealth({ status: 'unreachable' }))
    fetch(`${API}/books`).then(r => r.json()).then(setBooks).catch(() => setBooks([]))
  }, [])

  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: 640, margin: '40px auto', padding: 16 }}>
      <h1>Books Library</h1>
      <p>Backend: <strong>{health ? `${health.status} / database ${health.database}` : 'checking...'}</strong></p>
      <p>API: {API}</p>
      <h2>Books ({books.length})</h2>
      {books.length === 0 ? <p>No books yet.</p> : (
        <ul>
          {books.map(b => (
            <li key={b._id}>{b.title} — {b.author} ({b.year})</li>
          ))}
        </ul>
      )}
    </main>
  )
}