import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="page">
      <h1>About Page</h1>
      <div className="card">
        <p>This is an example About page using React Router v7.</p>
        <p>
          React Router v7 brings improved performance, better TypeScript support, and enhanced
          developer experience.
        </p>
        <nav style={{ marginTop: '2rem' }}>
          <Link to="/" className="link-button">
            Back to Home
          </Link>
          {' | '}
          <Link to="/contact" className="link-button">
            Go to Contact
          </Link>
        </nav>
      </div>
    </div>
  )
}
