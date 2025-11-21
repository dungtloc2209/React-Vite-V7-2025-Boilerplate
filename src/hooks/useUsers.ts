/**
 * Users Query Hooks
 * React Query hooks for users data fetching
 */

import { useQuery } from '@tanstack/react-query'
import { getAllUsers, getUserById, getUserByUsername } from '@/services/usersService'

// Query keys for cache management
export const usersKeys = {
  all: ['users'] as const,
  lists: () => [...usersKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) => [...usersKeys.lists(), filters] as const,
  details: () => [...usersKeys.all, 'detail'] as const,
  detail: (id: number) => [...usersKeys.details(), id] as const,
  byUsername: (username: string) => [...usersKeys.all, 'username', username] as const,
}

/**
 * Hook to fetch all users
 */
export const useUsers = () => {
  return useQuery({
    queryKey: usersKeys.lists(),
    queryFn: getAllUsers,
  })
}

/**
 * Hook to fetch a single user by ID
 */
export const useUser = (id: number) => {
  return useQuery({
    queryKey: usersKeys.detail(id),
    queryFn: () => getUserById(id),
    enabled: !!id,
  })
}

/**
 * Hook to fetch user by username
 */
export const useUserByUsername = (username: string) => {
  return useQuery({
    queryKey: usersKeys.byUsername(username),
    queryFn: () => getUserByUsername(username),
    enabled: !!username,
  })
}
