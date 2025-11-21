/**
 * Blog Service - Handles all blog-related data operations
 * This is the LOGIC layer - no UI code here
 */

export interface BlogPost {
  id: number
  slug: string
  title: string
  category: string
  content: string
}

// Mock data - in a real app, this would come from an API
const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'getting-started-with-react-router',
    title: 'Getting Started with React Router v7',
    category: 'tutorials',
    content:
      'Learn the basics of React Router v7 and how to set up routing in your React application.',
  },
  {
    id: 2,
    slug: 'advanced-routing-patterns',
    title: 'Advanced Routing Patterns',
    category: 'tutorials',
    content:
      'Explore advanced routing patterns including nested routes, dynamic routes, and route guards.',
  },
  {
    id: 3,
    slug: 'typescript-best-practices',
    title: 'TypeScript Best Practices',
    category: 'guides',
    content: 'Discover best practices for using TypeScript in your React applications.',
  },
  {
    id: 4,
    slug: 'state-management-in-2025',
    title: 'State Management in 2025',
    category: 'guides',
    content: 'An overview of modern state management solutions for React applications.',
  },
  {
    id: 5,
    slug: 'performance-optimization-tips',
    title: 'Performance Optimization Tips',
    category: 'performance',
    content: 'Tips and tricks to optimize the performance of your React applications.',
  },
]

/**
 * Get all blog posts
 */
export const getAllPosts = (): BlogPost[] => {
  return blogPosts
}

/**
 * Get a single blog post by ID
 */
export const getPostById = (id: number): BlogPost | undefined => {
  return blogPosts.find((post) => post.id === id)
}

/**
 * Get a single blog post by slug
 */
export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.slug === slug)
}

/**
 * Get all posts in a specific category
 */
export const getPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter((post) => post.category === category)
}

/**
 * Get all unique categories
 */
export const getAllCategories = (): string[] => {
  const categories = blogPosts.map((post) => post.category)
  return Array.from(new Set(categories))
}
