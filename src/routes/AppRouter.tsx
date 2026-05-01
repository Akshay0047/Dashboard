import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Spinner } from '@/components/Spinner'

const UsersListPage = lazy(() => import('@/features/users/pages/UsersListPage'))
const UserDetailPage = lazy(() => import('@/features/users/pages/UserDetailPage'))

function PageLoader() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <Spinner />
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <UsersListPage />
        </Suspense>
      </Layout>
    ),
  },
  {
    path: '/users/:id',
    element: (
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <UserDetailPage />
        </Suspense>
      </Layout>
    ),
  },
  {
    path: '*',
    element: (
      <Layout>
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
          <p className="text-6xl font-bold text-gray-200">404</p>
          <p className="text-lg font-semibold text-gray-700">Page not found</p>
          <a href="/" className="text-sm text-blue-600 hover:underline">Go home</a>
        </div>
      </Layout>
    ),
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
