/**
 * React Query Configuration
 * Global query client setup with default options
 */

import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time: How long data is considered fresh (5 minutes)
      staleTime: 1000 * 60 * 5,
      
      // Cache time: How long unused data stays in cache (10 minutes)
      gcTime: 1000 * 60 * 10,
      
      // Retry failed requests
      retry: 1,
      
      // Retry delay
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // Refetch on window focus (useful for real-time data)
      refetchOnWindowFocus: false,
      
      // Refetch on reconnect
      refetchOnReconnect: true,
      
      // Refetch on mount
      refetchOnMount: true,
    },
    mutations: {
      // Retry failed mutations
      retry: 0,
      
      // Global error handler for mutations
      onError: (error) => {
        console.error('Mutation Error:', error)
      },
    },
  },
})
