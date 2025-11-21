import { Link } from 'react-router-dom'

// Mock blog posts data
const blogPosts = [
  {
    id: 1,
    slug: 'getting-started-with-react-router',
    title: 'Getting Started with React Router v7',
    category: 'tutorials',
  },
  {
    id: 2,
    slug: 'advanced-routing-patterns',
    title: 'Advanced Routing Patterns',
    category: 'tutorials',
  },
  {
    id: 3,
    slug: 'typescript-best-practices',
    title: 'TypeScript Best Practices',
    category: 'guides',
  },
  {
    id: 4,
    slug: 'state-management-in-2025',
    title: 'State Management in 2025',
    category: 'guides',
  },
  {
    id: 5,
    slug: 'performance-optimization-tips',
    title: 'Performance Optimization Tips',
    category: 'performance',
  },
]

export default function BlogList() {
  return (
    <div className="card">
      <h2>All Blog Posts</h2>
      <p>Click on any post to view details. Each post has both an ID and a slug.</p>

      <div style={{ marginTop: '2rem', textAlign: 'left' }}>
        {blogPosts.map((post) => (
          <div
            key={post.id}
            style={{
              marginBottom: '1.5rem',
              padding: '1rem',
              background: 'rgba(100, 108, 255, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(100, 108, 255, 0.3)',
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: '0.5rem' }}>{post.title}</h3>
            <div style={{ marginBottom: '0.75rem', fontSize: '0.9rem', color: '#888' }}>
              Category:{' '}
              <Link to={`/blog/categories/${post.category}`} className="link-button">
                {post.category}
              </Link>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link
                to={`/blog/posts/${post.id}`}
                className="link-button"
                style={{
                  padding: '0.5rem 1rem',
                  background: 'rgba(100, 108, 255, 0.2)',
                  borderRadius: '4px',
                  display: 'inline-block',
                }}
              >
                View by ID ({post.id})
              </Link>
              <Link
                to={`/blog/posts/slug/${post.slug}`}
                className="link-button"
                style={{
                  padding: '0.5rem 1rem',
                  background: 'rgba(97, 218, 251, 0.2)',
                  borderRadius: '4px',
                  display: 'inline-block',
                }}
              >
                View by Slug
              </Link>
              <Link
                to={`/blog/posts-refactored/${post.id}`}
                className="link-button"
                style={{
                  padding: '0.5rem 1rem',
                  background: 'rgba(134, 239, 172, 0.2)',
                  borderRadius: '4px',
                  display: 'inline-block',
                }}
              >
                🏗️ Clean Architecture
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
