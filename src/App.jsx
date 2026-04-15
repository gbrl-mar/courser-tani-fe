import { useEffect, useState } from 'react'
import axios from './lib/axios'

function App() {
  const [status, setStatus] = useState('Checking...')
  const [isOnline, setIsOnline] = useState(false)

  useEffect(() => {
    // Testing API Connectivity (Mock or real if backend is up)
    const checkApi = async () => {
      try {
        const response = await axios.get('/')
        if (response.status === 200) {
          setStatus('Connected to Laravel')
          setIsOnline(true)
        }
      } catch (error) {
        setStatus('Backend Offline')
        setIsOnline(false)
        console.error('API Error:', error)
      }
    }

    checkApi()
  }, [])

  return (
    <>
      <header className="header">
        <div className="container nav">
          <div className="logo">CourserTani</div>
          <div className="status-badge status-online">
            Frontend Ready
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero animate-fade-in">
          <h1>Modern Learning Management</h1>
          <p>
            Welcome to the Courser-Tani frontend. This project is pre-configured with React, Axios, and a premium design system.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#" className="btn btn-primary">Get Started</a>
            <div className={`status-badge ${isOnline ? 'status-online' : 'status-offline'}`}>
              Backend: {status}
            </div>
          </div>
        </section>

        <section className="grid animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="card">
            <h3>API Integration</h3>
            <p>
              Pre-configured Axios instance in <code>src/lib/axios.js</code> with <code>withCredentials</code> for Sanctum Auth.
            </p>
          </div>
          <div className="card">
            <h3>Modern Styling</h3>
            <p>
              Custom CSS system with dark mode support, glassmorphism, and responsive layouts. No bulky frameworks.
            </p>
          </div>
          <div className="card">
            <h3>Folder Structure</h3>
            <p>
              Organized into <code>components</code>, <code>pages</code>, <code>hooks</code>, and <code>services</code> for scalability.
            </p>
          </div>
        </section>
      </main>

      <footer style={{ marginTop: 'auto', padding: '2rem 0', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        &copy; {new Date().getFullYear()} CourserTani Frontend Project.
      </footer>
    </>
  )
}

export default App
