import { Link, useParams } from 'react-router-dom'

// Mock data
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

const categoryInfo: Record<string, { name: string; description: string }> = {
  tutorials: { name: 'Tutorials', description: 'Step-by-step guides and tutorials' },
  guides: { name: 'Guides', description: 'In-depth guides and best practices' },
  performance: { name: 'Performance', description: 'Performance optimization tips' },
}

export default function CategoryPosts() {
  const { category } = useParams<{ category: string }>()

  const categoryData = category ? categoryInfo[category] : null
  const posts = blogPosts.filter((p) => p.category === category)

  if (!categoryData) {
    return (
      <div className="card">
        <h2>Category Not Found</h2>
        <p>
          No category found with slug: <code>{category}</code>
        </p>
        <Link to="/blog/categories" className="link-button">
          View All Categories
        </Link>
      </div>
    )
  }

  return (
    <div className="card">
      <div
        style={{
          padding: '1rem',
          background: 'rgba(100, 108, 255, 0.1)',
          borderRadius: '8px',
          marginBottom: '1.5rem',
        }}
      >
        <strong>📁 Category:</strong> <code>{category}</code>
      </div>

      <h2>{categoryData.name}</h2>
      <p style={{ color: '#888', marginBottom: '2rem' }}>{categoryData.description}</p>

      {posts.length === 0 ? (
        <p>No posts in this category yet.</p>
      ) : (
        <div style={{ textAlign: 'left' }}>
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                marginBottom: '1rem',
                padding: '1rem',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: '0.75rem' }}>{post.title}</h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  to={`/blog/posts/${post.id}`}
                  className="link-button"
                  style={{ fontSize: '0.9rem' }}
                >
                  View by ID
                </Link>
                <Link
                  to={`/blog/posts/slug/${post.slug}`}
                  className="link-button"
                  style={{ fontSize: '0.9rem' }}
                >
                  View by Slug
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <Link to="/blog/categories" className="link-button">
          ← All Categories
        </Link>
        <Link to="/blog" className="link-button">
          All Posts
        </Link>
      </div>
    </div>
  )
}
