/**
 * Create Post Page
 * Demonstrates React Query mutations with Axios
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCreatePost } from '@/hooks/usePosts'
import type { CreatePostDto } from '@/types/api'

export default function CreatePost() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<CreatePostDto>({
    title: '',
    body: '',
    userId: 1,
  })

  const createPostMutation = useCreatePost()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const newPost = await createPostMutation.mutateAsync(formData)
      console.log('Post created:', newPost)
      
      // Show success message
      alert(`Post created successfully! ID: ${newPost.id}`)
      
      // Navigate back to posts list
      navigate('/api-examples/posts')
    } catch (error) {
      console.error('Failed to create post:', error)
    }
  }

  return (
    <div className="card">
      <h2>Create New Post</h2>
      <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2rem' }}>
        This demonstrates React Query mutations with Axios for creating data.
      </p>

      <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label
            htmlFor="userId"
            style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: 'bold',
            }}
          >
            User ID
          </label>
          <input
            id="userId"
            type="number"
            value={formData.userId}
            onChange={(e) => setFormData({ ...formData, userId: Number(e.target.value) })}
            min="1"
            max="10"
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '1rem',
            }}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label
            htmlFor="title"
            style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: 'bold',
            }}
          >
            Title
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            placeholder="Enter post title..."
            style={{
              width: '100%',
              padding: '0.75rem',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '1rem',
            }}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label
            htmlFor="body"
            style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: 'bold',
            }}
          >
            Content
          </label>
          <textarea
            id="body"
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            required
            placeholder="Enter post content..."
            rows={6}
            style={{
              width: '100%',
              padding: '0.75rem',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '1rem',
              fontFamily: 'inherit',
              resize: 'vertical',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            type="submit"
            disabled={createPostMutation.isPending}
            style={{
              padding: '0.75rem 1.5rem',
              background: createPostMutation.isPending
                ? 'rgba(100, 108, 255, 0.5)'
                : 'rgba(100, 108, 255, 0.8)',
              border: '1px solid #646cff',
              borderRadius: '4px',
              color: 'white',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: createPostMutation.isPending ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {createPostMutation.isPending ? '⏳ Creating...' : '✅ Create Post'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/api-examples/posts')}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '1rem',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        </div>

        {createPostMutation.isError && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem',
              background: 'rgba(255, 68, 68, 0.1)',
              border: '1px solid rgba(255, 68, 68, 0.3)',
              borderRadius: '8px',
              color: '#ff4444',
            }}
          >
            ❌ Error: {createPostMutation.error?.message || 'Failed to create post'}
          </div>
        )}

        {createPostMutation.isSuccess && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem',
              background: 'rgba(134, 239, 172, 0.1)',
              border: '1px solid rgba(134, 239, 172, 0.3)',
              borderRadius: '8px',
              color: '#86efac',
            }}
          >
            ✅ Post created successfully!
          </div>
        )}
      </form>

      <div
        style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(97, 218, 251, 0.1)',
          borderRadius: '8px',
          fontSize: '0.9rem',
          border: '1px solid rgba(97, 218, 251, 0.3)',
        }}
      >
        <strong>💡 Mutation Features:</strong>
        <ul style={{ marginTop: '0.5rem', marginBottom: 0, paddingLeft: '1.5rem' }}>
          <li>Automatic loading states (isPending)</li>
          <li>Error handling with retry logic</li>
          <li>Optimistic updates to cache</li>
          <li>Automatic cache invalidation</li>
        </ul>
      </div>
    </div>
  )
}
