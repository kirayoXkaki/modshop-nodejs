import Link from 'next/link'
import ModCard from '@/components/ModCard'

interface User {
  id: string
  username: string
  displayName: string
  avatar?: string
  bio?: string
  joinedAt: string
}

interface Mod {
  id: string
  title: string
  description: string
  author: string
  authorId: string
  game: string
  category: string
  downloadCount: number
  thumbnail?: string
}

interface Donation {
  id: string
  modId: string
  userId: string
  userName: string
  amount: number
  anonymous: boolean
  message?: string
  createdAt: string
}

interface UserPageData {
  user: User
  mods: Mod[]
  stats: {
    modCount: number
    totalDownloads: number
    totalDonations: number
  }
  donations: Donation[]
}

async function getUserData(userId: string): Promise<UserPageData | null> {
  try {
    // 在服务器组件中，直接调用数据函数而不是 API
    const { getUserById, getModsByAuthorId, getTotalDonationsByAuthorId, getAllDonationsByAuthorId } = await import('@/lib/mockData')
    
    const user = getUserById(userId)
    if (!user) {
      return null
    }

    const mods = getModsByAuthorId(userId)
    const totalDonations = getTotalDonationsByAuthorId(userId)
    const donations = getAllDonationsByAuthorId(userId)
    const totalDownloads = mods.reduce((sum, mod) => sum + (mod.downloadCount || 0), 0)

    return {
      user,
      mods,
      stats: {
        modCount: mods.length,
        totalDownloads,
        totalDonations,
      },
      donations,
    }
  } catch (error) {
    console.error('Error fetching user data:', error)
    return null
  }
}

export default async function UserPage({ params }: { params: { id: string } }) {
  const data = await getUserData(params.id)

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">User Not Found</h1>
            <p className="text-gray-600 mb-8">The user you're looking for doesn't exist.</p>
            <Link
              href="/mods"
              className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Browse All Mods
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const { user, mods, stats, donations } = data

  return (
    <div className="min-h-screen bg-gray-50">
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
            <span className="text-gray-900">{user.displayName}</span>
          </div>
        </nav>

        {/* User Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-start space-x-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center text-4xl">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.displayName} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span>👤</span>
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.displayName}</h1>
              <p className="text-gray-600 mb-4">@{user.username}</p>
              {user.bio && (
                <p className="text-gray-700 mb-4">{user.bio}</p>
              )}
              <p className="text-sm text-gray-500">
                Joined {new Date(user.joinedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Mods Created</p>
                <p className="text-3xl font-bold text-gray-900">{stats.modCount}</p>
              </div>
              <div className="text-4xl">📦</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Downloads</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalDownloads.toLocaleString()}</p>
              </div>
              <div className="text-4xl">📥</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Donations</p>
                <p className="text-3xl font-bold text-gray-900">${stats.totalDonations.toFixed(2)}</p>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mods Section */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Mods ({mods.length})
            </h2>

            {mods.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-gray-600 text-lg mb-2">No mods yet</p>
                <p className="text-gray-500 text-sm">This user hasn't uploaded any mods.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mods.map((mod) => (
                  <ModCard
                    key={mod.id}
                    id={mod.id}
                    title={mod.title}
                    description={mod.description}
                    author={mod.author}
                    game={mod.game}
                    category={mod.category}
                    downloadCount={mod.downloadCount}
                    thumbnail={mod.thumbnail}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Donations Section */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Donations ({donations.length})
            </h2>

            {donations.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                <div className="text-4xl mb-3">💰</div>
                <p className="text-gray-600 text-sm">No donations yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {donations.slice(0, 10).map((donation) => {
                  const mod = mods.find((m) => m.id === donation.modId)
                  return (
                    <div
                      key={donation.id}
                      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="text-lg font-semibold text-gray-900">
                            ${donation.amount.toFixed(2)}
                          </p>
                          {mod && (
                            <Link
                              href={`/mods/${mod.id}`}
                              className="text-sm text-primary-600 hover:text-primary-700"
                            >
                              {mod.title}
                            </Link>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mb-2">
                        {donation.anonymous ? (
                          <span>Anonymous</span>
                        ) : (
                          <span>by {donation.userName}</span>
                        )}
                        {' • '}
                        {new Date(donation.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                      {donation.message && (
                        <p className="text-sm text-gray-700 italic mt-2">
                          "{donation.message}"
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

