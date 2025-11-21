/**
 * Posts API Service
 * Handles all post-related API calls using Axios
 */

import axiosInstance from '@/lib/axios'
import type { CreatePostDto, Post, UpdatePostDto } from '@/types/api'

/**
 * Get all posts
 */
export const getAllPosts = async (): Promise<Post[]> => {
  const response = await axiosInstance.get<Post[]>('/posts')
  return response.data
}

/**
 * Get a single post by ID
 */
export const getPostById = async (id: number): Promise<Post> => {
  const response = await axiosInstance.get<Post>(`/posts/${id}`)
  return response.data
}

/**
 * Get posts by user ID
 */
export const getPostsByUserId = async (userId: number): Promise<Post[]> => {
  const response = await axiosInstance.get<Post[]>('/posts', {
    params: { userId },
  })
  return response.data
}

/**
 * Create a new post
 */
export const createPost = async (data: CreatePostDto): Promise<Post> => {
  const response = await axiosInstance.post<Post>('/posts', data)
  return response.data
}

/**
 * Update a post
 */
export const updatePost = async (id: number, data: UpdatePostDto): Promise<Post> => {
  const response = await axiosInstance.put<Post>(`/posts/${id}`, data)
  return response.data
}

/**
 * Partially update a post
 */
export const patchPost = async (id: number, data: Partial<UpdatePostDto>): Promise<Post> => {
  const response = await axiosInstance.patch<Post>(`/posts/${id}`, data)
  return response.data
}

/**
 * Delete a post
 */
export const deletePost = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/posts/${id}`)
}
