/**
 * BlogPostByIdRefactored - Page Component (Container)
 * This demonstrates the CLEAN ARCHITECTURE:
 * - Uses custom hook (logic layer) to fetch data
 * - Uses presentational components (UI layer) to render
 * - Minimal logic in the page component itself
 */

import { useParams } from 'react-router-dom'
import { useBlogPostById } from '@/hooks/useBlogPost'
import BlogPostCard from '@/components/features/BlogPostCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorMessage from '@/components/ui/ErrorMessage'

export default function BlogPostByIdRefactored() {
  const { id } = useParams<{ id: string }>()
  const { post, loading, error } = useBlogPostById(id)

  // Handle loading state
  if (loading) {
    return <LoadingSpinner message="Loading blog post..." />
  }

  // Handle error state
  if (error || !post) {
    return (
      <ErrorMessage
        title="Post Not Found"
        message={error || `No blog post found with ID: ${id}`}
      />
    )
  }

  // Render the post using presentational component
  return <BlogPostCard post={post} viewMode="id" />
}
