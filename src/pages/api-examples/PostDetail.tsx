/**
 * Post Detail Page
 * Demonstrates React Query for single item fetching
 */

import { Link, useParams } from 'react-router-dom'
import { usePost } from '@/hooks/usePosts'
import { useUser } from '@/hooks/useUsers'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorMessage from '@/components/ui/ErrorMessage'

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  const postId = Number(id)

  const {
    data: post,
    isLoading: postLoading,
    isError: postError,
    error: postErrorData,
  } = usePost(postId)

  const {
    data: user,
    isLoading: userLoading,
    isError: userError,
  } = useUser(post?.userId || 0)

  if (postLoading) {
    return <LoadingSpinner message="Loading post details..." />
  }

  if (postError || !post) {
    return (
      <ErrorMessage
        title="Post Not Found"
        message={postErrorData?.message || `No post found with ID: ${id}`}
      />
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
        <strong>🔍 Post Details (React Query + Axios)</strong>
      </div>

      <h2>{post.title}</h2>

      <div
        style={{
          marginBottom: '1.5rem',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
        }}
      >
        <div style={{ marginBottom: '0.5rem' }}>
          <strong>Post ID:</strong> {post.id}
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <strong>User ID:</strong> {post.userId}
        </div>
        {userLoading && <div style={{ color: '#888' }}>Loading author...</div>}
        {userError && <div style={{ color: '#ff4444' }}>Failed to load author</div>}
        {user && (
          <div>
            <strong>Author:</strong>{' '}
            <Link to={`/api-examples/users/${user.id}`} className="link-button">
              {user.name} (@{user.username})
            </Link>
          </div>
        )}
      </div>

      <div
        style={{
          padding: '1.5rem',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '8px',
          marginBottom: '2rem',
        }}
      >
        <h3 style={{ marginTop: 0 }}>Content</h3>
        <p style={{ lineHeight: '1.6', textAlign: 'left', margin: 0 }}>{post.body}</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link
          to="/api-examples/posts"
          className="link-button"
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(100, 108, 255, 0.2)',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          ← Back to Posts
        </Link>
        {user && (
          <Link
            to={`/api-examples/users/${user.id}`}
            className="link-button"
            style={{
              padding: '0.6rem 1.2rem',
              background: 'rgba(97, 218, 251, 0.2)',
              borderRadius: '4px',
              display: 'inline-block',
            }}
          >
            View Author Profile
          </Link>
        )}
      </div>

      <div
        style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(134, 239, 172, 0.1)',
          borderRadius: '8px',
          fontSize: '0.9rem',
          border: '1px solid rgba(134, 239, 172, 0.3)',
        }}
      >
        <strong>💡 React Query Features:</strong>
        <ul style={{ marginTop: '0.5rem', marginBottom: 0, paddingLeft: '1.5rem' }}>
          <li>Automatic caching (data persists when navigating back)</li>
          <li>Background refetching on window focus</li>
          <li>Dependent queries (user loads after post)</li>
          <li>Loading and error states handled automatically</li>
        </ul>
      </div>
    </div>
  )
}
