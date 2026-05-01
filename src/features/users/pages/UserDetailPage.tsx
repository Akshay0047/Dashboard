import { Link, useParams } from 'react-router-dom'
import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'
import { useUser } from '../hooks/useUser'
import { SkeletonCard } from '@/components/Skeleton'
import { ErrorFallback } from '@/components/ErrorFallback'

function DetailField({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="text-sm text-gray-900">{value}</dd>
    </div>
  )
}

function UserProfile() {
  const { id } = useParams<{ id: string }>()
  const { data: user, isLoading, error } = useUser(id ? Number(id) : null)

  if (error) throw error
  if (isLoading) return <SkeletonCard />

  if (!user) return null

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <img
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
          className="h-20 w-20 rounded-full object-cover ring-4 ring-gray-100"
        />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-sm text-gray-500">@{user.username}</p>
          <span className="mt-1 inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 capitalize">
            {user.gender}
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <DetailField label="Email" value={user.email} />
        <DetailField label="Phone" value={user.phone} />
        <DetailField label="Age" value={user.age} />
        <DetailField label="City" value={`${user.address.city}, ${user.address.state}`} />
        <DetailField label="Country" value={user.address.country} />
        <DetailField label="Company" value={user.company.name} />
        <DetailField label="Department" value={user.company.department} />
        <DetailField label="Title" value={user.company.title} />
      </dl>
    </div>
  )
}

export default function UserDetailPage() {
  const { reset } = useQueryErrorResetBoundary()
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
        >
          ← Back to Users
        </Link>
      </div>
      <ErrorBoundary FallbackComponent={ErrorFallback} onReset={reset}>
        <UserProfile />
      </ErrorBoundary>
    </div>
  )
}
