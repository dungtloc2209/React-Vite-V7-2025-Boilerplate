/**
 * Custom Hook - Encapsulates blog post logic
 * This is the LOGIC layer - handles data fetching and state
 */

import { useEffect, useState } from 'react'
import type { BlogPost } from '@/services/blogService'
import { getPostById, getPostBySlug } from '@/services/blogService'

interface UseBlogPostByIdReturn {
  post: BlogPost | undefined
  loading: boolean
  error: string | null
}

/**
 * Hook to fetch a blog post by ID
 */
export const useBlogPostById = (id: string | undefined): UseBlogPostByIdReturn => {
  const [post, setPost] = useState<BlogPost | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setError('No ID provided')
      setLoading(false)
      return
    }

    // Simulate async operation (in real app, this would be an API call)
    const fetchPost = async () => {
      try {
        setLoading(true)
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 300))
        
        const foundPost = getPostById(Number(id))
        if (!foundPost) {
          setError(`Post with ID ${id} not found`)
        }
        setPost(foundPost)
      } catch (err) {
        setError('Failed to fetch post')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [id])

  return { post, loading, error }
}

/**
 * Hook to fetch a blog post by slug
 */
export const useBlogPostBySlug = (slug: string | undefined): UseBlogPostByIdReturn => {
  const [post, setPost] = useState<BlogPost | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setError('No slug provided')
      setLoading(false)
      return
    }

    const fetchPost = async () => {
      try {
        setLoading(true)
        await new Promise((resolve) => setTimeout(resolve, 300))
        
        const foundPost = getPostBySlug(slug)
        if (!foundPost) {
          setError(`Post with slug "${slug}" not found`)
        }
        setPost(foundPost)
      } catch (err) {
        setError('Failed to fetch post')
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [slug])

  return { post, loading, error }
}
