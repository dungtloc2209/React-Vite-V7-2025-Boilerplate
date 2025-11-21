import { Link } from 'react-router-dom'
import viteLogo from '/vite.svg'
import reactLogo from '../assets/react.svg'

export default function Home() {
  return (
    <div className="page">
      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>React Router v7 + Vite</h1>
      <div className="card">
        <p>Welcome to your React app with React Router v7!</p>
        <nav style={{ marginTop: '2rem' }}>
          <Link to="/about" className="link-button">
            About
          </Link>
          {' | '}
          <Link to="/contact" className="link-button">
            Contact
          </Link>
          {' | '}
          <Link to="/blog" className="link-button">
            Blog (Nested Routes)
          </Link>
          {' | '}
          <Link to="/api-examples/posts" className="link-button">
            API Examples (React Query + Axios)
          </Link>
          {' | '}
          <Link to="/tailwind-demo" className="link-button">
            Tailwind CSS Demo
          </Link>
        </nav>
      </div>
      <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
    </div>
  )
}
