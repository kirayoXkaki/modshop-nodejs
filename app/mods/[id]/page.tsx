import Link from 'next/link'
import { getModById } from '@/lib/mockData'
import DownloadButton from '@/components/DownloadButton'
import DonationButton from '@/components/DonationButton'
import ModStats from '@/components/ModStats'

interface PageProps {
  params: {
    id: string
  }
}

export default function ModDetailPage({ params }: PageProps) {
  const mod = getModById(params.id)

  if (!mod) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Mod Not Found</h1>
          <p className="text-gray-600 mb-8">The mod you're looking for doesn't exist.</p>
          <Link
            href="/mods"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Browse All Mods
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-primary-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/mods" className="hover:text-primary-600">
            Mods
          </Link>
          <span>/</span>
          <span className="text-gray-900">{mod.title}</span>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Mod Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{mod.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span>by</span>
                  <Link
                    href={`/users/${mod.authorId}`}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    {mod.author}
                  </Link>
                  <span>•</span>
                  <span>{mod.game}</span>
                  <span>•</span>
                  <span className="bg-gray-100 px-2 py-1 rounded">{mod.category}</span>
                </div>
              </div>
            </div>

            {/* Thumbnail */}
            <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
              {mod.thumbnail ? (
                <img
                  src={mod.thumbnail}
                  alt={mod.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-6xl text-gray-400">🎮</div>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {mod.description}
              </p>
            </div>

            {/* Tags */}
            {mod.tags && mod.tags.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {mod.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
            {/* Download Button */}
            <DownloadButton modId={mod.id} />

            {/* Donate Button */}
            <DonationButton modId={mod.id} authorName={mod.author} />

            {/* Stats */}
            <ModStats
              modId={mod.id}
              initialDownloadCount={mod.downloadCount}
              version={mod.version}
              fileSize={mod.fileSize}
              createdAt={mod.createdAt}
              updatedAt={mod.updatedAt}
            />

            {/* Author Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="text-sm text-gray-600 mb-2">Created by</div>
              <Link
                href={`/users/${mod.authorId}`}
                className="text-lg font-semibold text-primary-600 hover:text-primary-700"
              >
                {mod.author}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

