/**
 * Posts Query Hooks
 * React Query hooks for posts data fetching and mutations
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { CreatePostDto, Post, UpdatePostDto } from '@/types/api'
import {
  createPost,
  deletePost,
  getAllPosts,
  getPostById,
  getPostsByUserId,
  patchPost,
  updatePost,
} from '@/services/postsService'

// Query keys for cache management
export const postsKeys = {
  all: ['posts'] as const,
  lists: () => [...postsKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) => [...postsKeys.lists(), filters] as const,
  details: () => [...postsKeys.all, 'detail'] as const,
  detail: (id: number) => [...postsKeys.details(), id] as const,
  byUser: (userId: number) => [...postsKeys.all, 'user', userId] as const,
}

/**
 * Hook to fetch all posts
 */
export const usePosts = () => {
  return useQuery({
    queryKey: postsKeys.lists(),
    queryFn: getAllPosts,
  })
}

/**
 * Hook to fetch a single post by ID
 */
export const usePost = (id: number) => {
  return useQuery({
    queryKey: postsKeys.detail(id),
    queryFn: () => getPostById(id),
    enabled: !!id, // Only run query if id exists
  })
}

/**
 * Hook to fetch posts by user ID
 */
export const usePostsByUser = (userId: number) => {
  return useQuery({
    queryKey: postsKeys.byUser(userId),
    queryFn: () => getPostsByUserId(userId),
    enabled: !!userId,
  })
}

/**
 * Hook to create a new post
 */
export const useCreatePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatePostDto) => createPost(data),
    onSuccess: (newPost) => {
      // Invalidate and refetch posts list
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
      
      // Optionally add the new post to the cache
      queryClient.setQueryData<Post[]>(postsKeys.lists(), (old) => {
        return old ? [newPost, ...old] : [newPost]
      })
    },
    onError: (error) => {
      console.error('Failed to create post:', error)
    },
  })
}

/**
 * Hook to update a post
 */
export const useUpdatePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdatePostDto }) => updatePost(id, data),
    onSuccess: (updatedPost) => {
      // Update the specific post in cache
      queryClient.setQueryData<Post>(postsKeys.detail(updatedPost.id), updatedPost)
      
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
    },
  })
}

/**
 * Hook to partially update a post
 */
export const usePatchPost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<UpdatePostDto> }) => patchPost(id, data),
    onSuccess: (updatedPost) => {
      queryClient.setQueryData<Post>(postsKeys.detail(updatedPost.id), updatedPost)
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
    },
  })
}

/**
 * Hook to delete a post
 */
export const useDeletePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => deletePost(id),
    onSuccess: (_, deletedId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: postsKeys.detail(deletedId) })
      
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
    },
  })
}
