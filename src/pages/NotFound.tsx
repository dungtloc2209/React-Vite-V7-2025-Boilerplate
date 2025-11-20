import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <h1>404 - Page Not Found</h1>
      <div className="card">
        <p>Oops! The page you're looking for doesn't exist.</p>
        <nav style={{ marginTop: '2rem' }}>
          <Link to="/" className="link-button">
            Back to Home
          </Link>
        </nav>
      </div>
    </div>
  )
}
