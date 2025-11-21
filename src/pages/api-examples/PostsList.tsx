/**
 * Posts List Page
 * Demonstrates React Query with Axios for data fetching
 */

import { Link } from 'react-router-dom'
import { usePosts } from '@/hooks/usePosts'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorMessage from '@/components/ui/ErrorMessage'

export default function PostsList() {
  const { data: posts, isLoading, isError, error, refetch } = usePosts()

  if (isLoading) {
    return <LoadingSpinner message="Loading posts from API..." />
  }

  if (isError) {
    return (
      <ErrorMessage
        title="Failed to Load Posts"
        message={error?.message || 'An error occurred while fetching posts'}
        onRetry={() => refetch()}
      />
    )
  }

  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}
      >
        <h2 style={{ margin: 0 }}>Posts from API</h2>
        <div
          style={{
            padding: '0.5rem 1rem',
            background: 'rgba(134, 239, 172, 0.2)',
            borderRadius: '4px',
            fontSize: '0.9rem',
          }}
        >
          ✅ Using React Query + Axios
        </div>
      </div>

      <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2rem' }}>
        This page demonstrates fetching data from JSONPlaceholder API using React Query and Axios.
        Data is cached and automatically refetched when needed.
      </p>

      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link
          to="/api-examples/posts/create"
          className="link-button"
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(100, 108, 255, 0.2)',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          ➕ Create New Post
        </Link>
        <button
          type="button"
          onClick={() => refetch()}
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(97, 218, 251, 0.2)',
            border: '1px solid rgba(97, 218, 251, 0.3)',
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          🔄 Refresh
        </button>
      </div>

      <div style={{ textAlign: 'left' }}>
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          }}
        >
          {posts?.slice(0, 12).map((post) => (
            <Link
              key={post.id}
              to={`/api-examples/posts/${post.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  padding: '1rem',
                  background: 'rgba(100, 108, 255, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(100, 108, 255, 0.3)',
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                  height: '100%',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(100, 108, 255, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(100, 108, 255, 0.1)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: '#888',
                    marginBottom: '0.5rem',
                  }}
                >
                  Post #{post.id} • User {post.userId}
                </div>
                <h3
                  style={{
                    margin: '0 0 0.5rem 0',
                    fontSize: '1rem',
                    color: '#646cff',
                  }}
                >
                  {post.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    color: 'rgba(255, 255, 255, 0.7)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  {post.body}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div
          style={{
            marginTop: '2rem',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '8px',
            fontSize: '0.9rem',
          }}
        >
          <strong>Total Posts:</strong> {posts?.length || 0} (Showing first 12)
        </div>
      </div>
    </div>
  )
}
