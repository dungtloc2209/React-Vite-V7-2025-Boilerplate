/**
 * Route constants for the application
 * Use these constants to ensure consistent routing throughout the app
 */

// Base routes
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  TAILWIND_DEMO: '/tailwind-demo',
  
  // Blog routes
  BLOG: {
    ROOT: '/blog',
    LIST: '/blog',
    POST_BY_ID: (id: string | number) => `/blog/posts/${id}`,
    POST_BY_ID_REFACTORED: (id: string | number) => `/blog/posts-refactored/${id}`,
    POST_BY_SLUG: (slug: string) => `/blog/posts/slug/${slug}`,
    CATEGORIES: '/blog/categories',
    CATEGORY_POSTS: (category: string) => `/blog/categories/${category}`,
  },
  
  // API Examples routes
  API_EXAMPLES: {
    POSTS: '/api-examples/posts',
    POST_DETAIL: (id: string | number) => `/api-examples/posts/${id}`,
    POST_CREATE: '/api-examples/posts/create',
  },
} as const;

// Route paths (for router configuration)
export const ROUTE_PATHS = {
  HOME: '/',
  ABOUT: 'about',
  CONTACT: 'contact',
  TAILWIND_DEMO: 'tailwind-demo',
  
  BLOG: {
    ROOT: 'blog',
    POST_BY_ID: 'posts/:id',
    POST_BY_ID_REFACTORED: 'posts-refactored/:id',
    POST_BY_SLUG: 'posts/slug/:slug',
    CATEGORIES: 'categories',
    CATEGORY_POSTS: 'categories/:category',
  },
  
  API_EXAMPLES: {
    ROOT: 'api-examples',
    POSTS: 'posts',
    POST_DETAIL: 'posts/:id',
    POST_CREATE: 'posts/create',
  },
} as const;
