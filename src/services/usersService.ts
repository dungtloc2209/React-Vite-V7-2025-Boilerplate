/**
 * Users API Service
 * Handles all user-related API calls using Axios
 */

import axiosInstance from '@/lib/axios'
import type { User } from '@/types/api'

/**
 * Get all users
 */
export const getAllUsers = async (): Promise<User[]> => {
  const response = await axiosInstance.get<User[]>('/users')
  return response.data
}

/**
 * Get a single user by ID
 */
export const getUserById = async (id: number): Promise<User> => {
  const response = await axiosInstance.get<User>(`/users/${id}`)
  return response.data
}

/**
 * Get user by username
 */
export const getUserByUsername = async (username: string): Promise<User[]> => {
  const response = await axiosInstance.get<User[]>('/users', {
    params: { username },
  })
  return response.data
}
