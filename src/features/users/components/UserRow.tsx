import { memo } from 'react'
import { useNavigate } from 'react-router-dom'
import type { User } from '@/api/users'

interface UserRowProps {
  user: User
}

export const UserRow = memo(function UserRow({ user }: UserRowProps) {
  const navigate = useNavigate()

  return (
    <tr
      className="cursor-pointer border-b border-gray-100 hover:bg-blue-50/50 transition-colors"
      onClick={() => navigate(`/users/${user.id}`)}
      tabIndex={0}
      role="button"
      aria-label={`View ${user.firstName} ${user.lastName}`}
      onKeyDown={e => e.key === 'Enter' && navigate(`/users/${user.id}`)}
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={user.image}
            alt=""
            className="h-9 w-9 rounded-full object-cover"
            loading="lazy"
          />
          <span className="font-medium text-gray-900">
            {user.firstName} {user.lastName}
          </span>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{user.phone}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{user.company.name}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{user.age}</td>
    </tr>
  )
})
