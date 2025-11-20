import { Link } from 'react-router-dom'

export default function Contact() {
  return (
    <div className="page">
      <h1>Contact Page</h1>
      <div className="card">
        <p>Get in touch with us!</p>
        <form style={{ marginTop: '1rem', textAlign: 'left' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '4px',
                border: '1px solid #646cff',
              }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              style={{
                width: '100%',
                padding: '0.5rem',
                borderRadius: '4px',
                border: '1px solid #646cff',
              }}
            />
          </div>
          <button type="submit" style={{ padding: '0.6em 1.2em' }}>
            Submit
          </button>
        </form>
        <nav style={{ marginTop: '2rem' }}>
          <Link to="/" className="link-button">
            Back to Home
          </Link>
          {' | '}
          <Link to="/about" className="link-button">
            Go to About
          </Link>
        </nav>
      </div>
    </div>
  )
}
