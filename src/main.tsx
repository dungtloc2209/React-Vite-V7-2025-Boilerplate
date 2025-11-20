import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { About, Contact, Home, NotFound } from './pages'
import {
  BlogLayout,
  BlogList,
  BlogPostById,
  BlogPostBySlug,
  CategoryList,
  CategoryPosts,
} from './pages/blog'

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
    ],
  },
])

const rootElement = document.getElementById('root')
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )
}
