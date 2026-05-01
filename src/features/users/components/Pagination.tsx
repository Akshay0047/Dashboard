interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  isPlaceholderData: boolean
}

export function Pagination({ page, totalPages, onPageChange, isPlaceholderData }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = buildPageNumbers(page, totalPages)

  return (
    <nav className="flex items-center justify-between" aria-label="Pagination">
      <p className="text-sm text-gray-600">
        Page <span className="font-medium">{page}</span> of <span className="font-medium">{totalPages}</span>
      </p>
      <ol className="flex items-center gap-1">
        <li>
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
            aria-label="Previous page"
          >
            ←
          </button>
        </li>
        {pages.map((p, i) =>
          p === '…' ? (
            <li key={`ellipsis-${i}`} className="px-2 text-gray-400 select-none">…</li>
          ) : (
            <li key={p}>
              <button
                onClick={() => onPageChange(p as number)}
                aria-current={p === page ? 'page' : undefined}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  p === page
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {p}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages || isPlaceholderData}
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
            aria-label="Next page"
          >
            →
          </button>
        </li>
      </ol>
    </nav>
  )
}

function buildPageNumbers(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const result: (number | '…')[] = [1]
  if (current > 3) result.push('…')
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) result.push(p)
  if (current < total - 2) result.push('…')
  result.push(total)
  return result
}
