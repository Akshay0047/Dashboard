import type { User } from '@/api/users'
import { UserRow } from './UserRow'
import { SkeletonRow } from '@/components/Skeleton'

interface UsersTableProps {
  users: User[]
  isLoading: boolean
  pageSize: number
}

export function UsersTable({ users, isLoading, pageSize }: UsersTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Age</th>
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: pageSize }).map((_, i) => <SkeletonRow key={i} />)
            : users.map(user => <UserRow key={user.id} user={user} />)}
          {!isLoading && users.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-12 text-center text-gray-500">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
