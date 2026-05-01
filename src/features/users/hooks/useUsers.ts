import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getUsers } from '@/api/users'

interface UseUsersOptions {
  q: string
  page: number
  pageSize?: number
}

export function useUsers({ q, page, pageSize = 10 }: UseUsersOptions) {
  return useQuery({
    queryKey: ['users', { q, page, pageSize }],
    queryFn: () => getUsers({ q: q || undefined, limit: pageSize, skip: (page - 1) * pageSize }),
    placeholderData: keepPreviousData,
  })
}
