/**
 * BlogPostCard Component - Pure UI Component
 * This is the UI layer - only handles presentation, receives data via props
 */

import { Link } from 'react-router-dom'
import type { BlogPost } from '@/services/blogService'

interface BlogPostCardProps {
  post: BlogPost
  viewMode?: 'id' | 'slug'
}

export default function BlogPostCard({ post, viewMode = 'id' }: BlogPostCardProps) {
  return (
    <div className="card">
      {viewMode && (
        <div
          style={{
            padding: '1rem',
            background: 'rgba(100, 108, 255, 0.1)',
            borderRadius: '8px',
            marginBottom: '1.5rem',
          }}
        >
          <strong>🔍 Viewing by {viewMode.toUpperCase()}:</strong>{' '}
          {viewMode === 'id' ? post.id : post.slug}
        </div>
      )}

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
          to={`/blog/posts/slug/${post.slug}`}
          className="link-button"
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(97, 218, 251, 0.2)',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          View by Slug
        </Link>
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
          View by ID
        </Link>
        <Link
          to="/blog"
          className="link-button"
          style={{
            padding: '0.6rem 1.2rem',
            background: 'rgba(100, 108, 255, 0.2)',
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
