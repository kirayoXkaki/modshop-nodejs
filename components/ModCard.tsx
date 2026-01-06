import Link from 'next/link'

interface ModCardProps {
  id: string
  title: string
  description: string
  author: string
  game: string
  category: string
  downloadCount: number
  thumbnail?: string
}

export default function ModCard({
  id,
  title,
  description,
  author,
  game,
  category,
  downloadCount,
  thumbnail,
}: ModCardProps) {
  return (
    <Link
      href={`/mods/${id}`}
      className="block bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
    >
      {/* Thumbnail */}
      <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="text-4xl text-gray-400">🎮</div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {title}
          </h3>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span className="bg-gray-100 px-2 py-1 rounded">{game}</span>
          <span className="bg-gray-100 px-2 py-1 rounded">{category}</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <span className="text-sm text-gray-600">by {author}</span>
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-1">📥</span>
            <span>{downloadCount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

