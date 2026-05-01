export function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gray-200" />
          <div className="h-4 w-32 rounded bg-gray-200" />
        </div>
      </td>
      <td className="px-4 py-3"><div className="h-4 w-40 rounded bg-gray-200" /></td>
      <td className="px-4 py-3"><div className="h-4 w-24 rounded bg-gray-200" /></td>
      <td className="px-4 py-3"><div className="h-4 w-28 rounded bg-gray-200" /></td>
      <td className="px-4 py-3"><div className="h-4 w-8 rounded bg-gray-200" /></td>
    </tr>
  )
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4 mb-6">
        <div className="h-20 w-20 rounded-full bg-gray-200" />
        <div className="space-y-2">
          <div className="h-6 w-40 rounded bg-gray-200" />
          <div className="h-4 w-32 rounded bg-gray-200" />
        </div>
      </div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="mb-3 h-4 rounded bg-gray-200" style={{ width: `${60 + i * 7}%` }} />
      ))}
    </div>
  )
}
