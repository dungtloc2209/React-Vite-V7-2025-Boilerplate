import { Link, useNavigate, useParams } from 'react-router-dom'

// Mock data
const blogPosts = [
  {
    id: 1,
    slug: 'getting-started-with-react-router',
    title: 'Getting Started with React Router v7',
    category: 'tutorials',
    content:
      'Learn the basics of React Router v7 and how to set up routing in your React application.',
  },
  {
    id: 2,
    slug: 'advanced-routing-patterns',
    title: 'Advanced Routing Patterns',
    category: 'tutorials',
    content:
      'Explore advanced routing patterns including nested routes, dynamic routes, and route guards.',
  },
  {
    id: 3,
    slug: 'typescript-best-practices',
    title: 'TypeScript Best Practices',
    category: 'guides',
    content: 'Discover best practices for using TypeScript in your React applications.',
  },
  {
    id: 4,
    slug: 'state-management-in-2025',
    title: 'State Management in 2025',
    category: 'guides',
    content: 'An overview of modern state management solutions for React applications.',
  },
  {
    id: 5,
    slug: 'performance-optimization-tips',
    title: 'Performance Optimization Tips',
    category: 'performance',
    content: 'Tips and tricks to optimize the performance of your React applications.',
  },
]

export default function BlogPostBySlug() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="card">
        <h2>Post Not Found</h2>
        <p>
          No blog post found with slug: <code>{slug}</code>
        </p>
        <button type="button" onClick={() => navigate('/blog')} style={{ marginTop: '1rem' }}>
          Back to Blog
        </button>
      </div>
    )
  }

  return (
    <div className="card">
      <div
        style={{
          padding: '1rem',
          background: 'rgba(97, 218, 251, 0.1)',
          borderRadius: '8px',
          marginBottom: '1.5rem',
        }}
      >
        <strong>🔍 Viewing by Slug:</strong> <code>{slug}</code>
      </div>

      <h2>{post.title}</h2>

      <div
        style={{
          marginBottom: '1.5rem',
          padding: '0.5rem 1rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px',
          fontSize: '0.9rem',
        }}
      >
        <div>
          <strong>ID:</strong> {post.id}
        </div>
        <div>
          <strong>Slug:</strong> {post.slug}
        </div>
        <div>
          <strong>Category:</strong>{' '}
          <Link to={`/blog/categories/${post.category}`} className="link-button">
            {post.category}
          </Link>
        </div>
      </div>

      <p style={{ lineHeight: '1.6', textAlign: 'left' }}>{post.content}</p>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link
          to={`/blog/posts/${post.id}`}
          className="link-button"
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(100, 108, 255, 0.2)',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          View by ID Instead
        </Link>
        <Link
          to="/blog"
          className="link-button"
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(97, 218, 251, 0.2)',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          Back to All Posts
        </Link>
      </div>
    </div>
  )
}
