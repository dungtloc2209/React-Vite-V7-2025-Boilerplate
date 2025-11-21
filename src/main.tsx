import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './index.css'
import App from './App.tsx'
import { About, Contact, Home, NotFound, TailwindDemo } from './pages'
import {
  BlogLayout,
  BlogList,
  BlogPostById,
  BlogPostByIdRefactored,
  BlogPostBySlug,
  CategoryList,
  CategoryPosts,
} from './pages/blog'
import { CreatePost, PostDetail, PostsList } from './pages/api-examples'
import { queryClient } from './lib/react-query'

// Create router with React Router v7
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'tailwind-demo',
        element: <TailwindDemo />,
      },
      // Nested blog routes with dynamic parameters
      {
        path: 'blog',
        element: <BlogLayout />,
        children: [
          {
            index: true,
            element: <BlogList />,
          },
          {
            path: 'posts/:id',
            element: <BlogPostById />,
          },
          {
            path: 'posts-refactored/:id',
            element: <BlogPostByIdRefactored />,
          },
          {
            path: 'posts/slug/:slug',
            element: <BlogPostBySlug />,
          },
          {
            path: 'categories',
            element: <CategoryList />,
          },
          {
            path: 'categories/:category',
            element: <CategoryPosts />,
          },
        ],
      },
      // API Examples - React Query + Axios
      {
        path: 'api-examples',
        children: [
          {
            path: 'posts',
            element: <PostsList />,
          },
          {
            path: 'posts/:id',
            element: <PostDetail />,
          },
          {
            path: 'posts/create',
            element: <CreatePost />,
          },
        ],
      },
    ],
  },
])

const rootElement = document.getElementById('root')
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </StrictMode>
  )
}
