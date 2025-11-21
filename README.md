# React Vite V7 2025 Boilerplate

A modern React boilerplate with **React Router v7**, **React Query (TanStack Query)**, **Axios**, and **TypeScript**, following clean architecture principles.

## 🚀 Features

- ⚡ **Vite** - Lightning-fast build tool
- ⚛️ **React 18** - Latest React with Compiler enabled
- 🎯 **TypeScript** - Type safety throughout
- 🛣️ **React Router v7** - Modern routing with nested routes
- 🔄 **React Query** - Powerful data fetching and caching
- 📡 **Axios** - HTTP client with interceptors
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🏗️ **Clean Architecture** - Separation of UI and logic
- 🛠️ **DevTools** - React Query DevTools included
- 📦 **Path Aliases** - Clean imports with `@/` prefix

## 📁 Project Structure

```
src/
├── components/          # UI components
│   ├── ui/             # Reusable UI components (LoadingSpinner, ErrorMessage)
│   └── features/       # Feature-specific components (BlogPostCard)
├── hooks/              # Custom React hooks (usePosts, useUsers)
├── lib/                # Third-party library configurations
│   ├── axios.ts        # Axios instance with interceptors
│   └── react-query.ts  # React Query client config
├── pages/              # Page components (routes)
│   ├── blog/          # Blog example pages
│   └── api-examples/  # React Query + Axios examples
├── services/           # API service layer (postsService, usersService)
├── types/              # TypeScript type definitions
├── utils/              # Helper functions and constants
│   ├── const.ts       # Constants (API_URL)
│   └── helper.ts      # Helper functions
└── main.tsx           # App entry point with providers
```

## 🎯 Architecture Principles

### **Separation of Concerns**

1. **UI Layer** (`components/`, `pages/`)
   - Pure presentation components
   - Receive data via props
   - No business logic

2. **Logic Layer** (`hooks/`, `services/`)
   - Data fetching and mutations
   - Business logic
   - No JSX/UI code

3. **Configuration** (`lib/`, `utils/`)
   - Third-party setup
   - Constants and helpers

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite |
| **Routing** | React Router v7 |
| **Data Fetching** | React Query (TanStack Query) |
| **HTTP Client** | Axios |
| **Styling** | Tailwind CSS |
| **Linting** | Biome |

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Project architecture and folder structure
- **[REACT_QUERY_AXIOS.md](./REACT_QUERY_AXIOS.md)** - React Query + Axios integration guide
- **[TAILWIND_CSS.md](./TAILWIND_CSS.md)** - Tailwind CSS setup and usage guide
- **[PATH_ALIASES.md](./PATH_ALIASES.md)** - Path aliases configuration and usage
- **[src/components/README.md](./src/components/README.md)** - Component guidelines

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 🎓 Examples

### 1. **Blog Routes** (React Router v7)
- `/blog` - Blog list
- `/blog/posts/:id` - Post by ID
- `/blog/posts-refactored/:id` - Clean architecture example
- `/blog/posts/slug/:slug` - Post by slug
- `/blog/categories` - Category list
- `/blog/categories/:category` - Posts by category

### 2. **API Examples** (React Query + Axios)
- `/api-examples/posts` - Posts list with caching
- `/api-examples/posts/:id` - Post detail with dependent queries
- `/api-examples/posts/create` - Create post with mutations

### 3. **Tailwind CSS Demo**
- `/tailwind-demo` - Interactive showcase of Tailwind CSS utilities

## 🔧 Configuration

### Axios Instance

```tsx
// src/lib/axios.ts
import axiosInstance from '@/lib/axios'

// Configured with:
// - Base URL from constants
// - Request/response interceptors
// - Global error handling
// - Auth token injection
```

### React Query

```tsx
// src/lib/react-query.ts
import { queryClient } from '@/lib/react-query'

// Configured with:
// - 5 min stale time
// - 10 min cache time
// - Retry logic
// - Refetch strategies
```

## 📖 Usage Patterns

### Fetching Data

```tsx
import { usePosts } from '@/hooks/usePosts'

function PostsList() {
  const { data, isLoading, isError } = usePosts()
  
  if (isLoading) return <LoadingSpinner />
  if (isError) return <ErrorMessage />
  
  return <div>{data?.map(post => ...)}</div>
}
```

### Creating Data

```tsx
import { useCreatePost } from '@/hooks/usePosts'

function CreatePost() {
  const mutation = useCreatePost()
  
  const handleSubmit = async (data) => {
    await mutation.mutateAsync(data)
  }
  
  return <form onSubmit={handleSubmit}>...</form>
}
```

## 🎨 Component Patterns

### UI Components (Presentational)

```tsx
// components/ui/LoadingSpinner.tsx
export default function LoadingSpinner({ message }) {
  return <div>{message}</div>
}
```

### Feature Components

```tsx
// components/features/BlogPostCard.tsx
export default function BlogPostCard({ post }) {
  return <div>{post.title}</div>
}
```

### Page Components (Containers)

```tsx
// pages/PostsList.tsx
export default function PostsList() {
  const { data } = usePosts() // Logic
  return <BlogPostCard post={data} /> // UI
}
```

## 📦 Path Aliases

Clean imports with `@/` prefix - no more `../../../`!

```tsx
// ✅ Clean and readable
import { usePosts } from '@/hooks/usePosts'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { Post } from '@/types/api'
import axiosInstance from '@/lib/axios'

// ❌ Instead of this mess
import { usePosts } from '../../../hooks/usePosts'
import LoadingSpinner from '../../../components/ui/LoadingSpinner'
```

**Available aliases:**
- `@/components/*` - UI components
- `@/hooks/*` - Custom hooks
- `@/services/*` - API services
- `@/lib/*` - Library configs
- `@/types/*` - TypeScript types
- `@/constants/*` - Constants
- `@/pages/*` - Pages
- `@/assets/*` - Assets

See **[PATH_ALIASES.md](./PATH_ALIASES.md)** for complete guide.

## 🔑 Key Features Demonstrated

### React Router v7
- ✅ Nested routes
- ✅ Dynamic parameters
- ✅ Route layouts
- ✅ Error boundaries

### React Query
- ✅ Data fetching with caching
- ✅ Mutations (create, update, delete)
- ✅ Dependent queries
- ✅ Cache invalidation
- ✅ Loading/error states
- ✅ DevTools integration

### Clean Architecture
- ✅ Separation of UI and logic
- ✅ Reusable components
- ✅ Service layer for API calls
- ✅ Custom hooks for data fetching
- ✅ TypeScript types

## 🛠️ Development Tools

### React Query DevTools

Access in development mode:
- Click the React Query icon (bottom-left)
- View all queries and cache
- Manually trigger refetches

### Browser DevTools

- React DevTools extension
- Network tab for API calls
- Console for Axios logs

## 📝 Scripts

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm lint         # Run Biome linter
pnpm lint:fix     # Fix linting issues
```

## 🤝 Contributing

This is a boilerplate template. Feel free to:
- Add new features
- Improve architecture
- Add more examples
- Update dependencies

## 📄 License

MIT

## 🙏 Acknowledgments

- [Vite](https://vite.dev/)
- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query/)
- [Axios](https://axios-http.com/)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - Free API for testing

---

**Built with ❤️ using modern React best practices**
