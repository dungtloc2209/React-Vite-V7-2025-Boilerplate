import { Link, Outlet, useLocation } from 'react-router-dom'

export default function BlogLayout() {
  const location = useLocation()

  return (
    <div className="page">
      <h1>Blog Section</h1>

      <nav
        style={{
          marginBottom: '2rem',
          padding: '1rem',
          background: 'rgba(100, 108, 255, 0.1)',
          borderRadius: '8px',
        }}
      >
        <div style={{ marginBottom: '1rem' }}>
          <strong>Blog Navigation:</strong>
        </div>
        <Link to="/blog" className="link-button">
          All Posts
        </Link>
        {' | '}
        <Link to="/blog/categories" className="link-button">
          Categories
        </Link>
        {' | '}
        <Link to="/" className="link-button">
          Back to Home
        </Link>
      </nav>

      <div
        style={{
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          marginBottom: '1rem',
        }}
      >
        <small>
          Current path: <code>{location.pathname}</code>
        </small>
      </div>

      {/* Child routes render here */}
      <Outlet />
    </div>
  )
}
