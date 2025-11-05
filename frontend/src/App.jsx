import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')
  const [error, setError] = useState(null)

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'

    fetch(`${apiUrl}/api/hello/`)
      .then(response => response.json())
      .then(data => {
        setMessage(data.message)
      })
      .catch(err => {
        setError('Failed to connect to backend')
        console.error('Error:', err)
      })
  }, [])

  return (
    <div className="App">
      <div className="container">
        <h1>Practice Project</h1>
        <div className="card">
          <h2>Frontend: React + Vite</h2>
          <h2>Backend: Django</h2>
          <h2>Database: Supabase</h2>
        </div>
        <div className="status">
          <h3>Backend Status:</h3>
          {error ? (
            <p className="error">{error}</p>
          ) : (
            <p className="success">{message}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
