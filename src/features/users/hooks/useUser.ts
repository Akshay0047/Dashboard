import { useQuery } from '@tanstack/react-query'
import { getUserById } from '@/api/users'

export function useUser(id: number | null) {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => getUserById(id!),
    enabled: id !== null,
  })
}
