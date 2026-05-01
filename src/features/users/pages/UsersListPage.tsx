import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'
import { SearchBar } from '../components/SearchBar'
import { UsersTable } from '../components/UsersTable'
import { Pagination } from '../components/Pagination'
import { ErrorFallback } from '@/components/ErrorFallback'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useUsers } from '../hooks/useUsers'

const PAGE_SIZE = 10

function UsersList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '')
  const debouncedSearch = useDebouncedValue(searchInput, 400)
  const page = Number(searchParams.get('page') ?? '1')

  const { data, isLoading, isPlaceholderData, error } = useUsers({
    q: debouncedSearch,
    page,
    pageSize: PAGE_SIZE,
  })

  if (error) throw error

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0

  function handleSearch(value: string) {
    setSearchInput(value)
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      if (value) next.set('q', value)
      else next.delete('q')
      next.set('page', '1')
      return next
    })
  }

  function handlePageChange(newPage: number) {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      next.set('page', String(newPage))
      return next
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          {data && (
            <p className="mt-1 text-sm text-gray-500">
              {data.total} {data.total === 1 ? 'user' : 'users'} found
              {debouncedSearch && ` for "${debouncedSearch}"`}
            </p>
          )}
        </div>
        <div className="w-full sm:w-72">
          <SearchBar value={searchInput} onChange={handleSearch} />
        </div>
      </div>

      <UsersTable users={data?.users ?? []} isLoading={isLoading} pageSize={PAGE_SIZE} />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        isPlaceholderData={isPlaceholderData}
      />
    </div>
  )
}

export default function UsersListPage() {
  const { reset } = useQueryErrorResetBoundary()
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={reset}>
      <UsersList />
    </ErrorBoundary>
  )
}
