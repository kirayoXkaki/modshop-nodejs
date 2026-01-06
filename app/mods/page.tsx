'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import ModCard from '@/components/ModCard'

interface Mod {
  id: string
  title: string
  description: string
  author: string
  game: string
  category: string
  downloadCount: number
  thumbnail?: string
}

const GAMES = ['All', 'Minecraft', 'Terraria', 'Stardew Valley', 'Other']
const CATEGORIES = [
  'All',
  'Weapon',
  'Environment',
  'Graphics',
  'Magic',
  'Survival',
  'Creatures',
  'Utility',
  'Other',
]

export default function ModsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [mods, setMods] = useState<Mod[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 从 URL 参数获取筛选条件
  const query = searchParams.get('q') || ''
  const game = searchParams.get('game') || 'All'
  const category = searchParams.get('category') || 'All'
  const sortBy = (searchParams.get('sortBy') as 'downloads' | 'date' | 'title') || 'downloads'
  const sortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc'

  // 本地状态
  const [searchQuery, setSearchQuery] = useState(query)
  const [selectedGame, setSelectedGame] = useState(game)
  const [selectedCategory, setSelectedCategory] = useState(category)
  const [selectedSortBy, setSelectedSortBy] = useState(sortBy)
  const [selectedSortOrder, setSelectedSortOrder] = useState(sortOrder)

  // 加载 Mods
  useEffect(() => {
    const loadMods = async () => {
      setIsLoading(true)
      try {
        const params = new URLSearchParams()
        if (query) params.set('q', query)
        if (game !== 'All') params.set('game', game)
        if (category !== 'All') params.set('category', category)
        params.set('sortBy', sortBy)
        params.set('sortOrder', sortOrder)

        const response = await fetch(`/api/mods/search?${params.toString()}`)
        if (!response.ok) {
          throw new Error('Failed to load mods')
        }

        const data = await response.json()
        setMods(data.mods || [])
      } catch (error) {
        console.error('Error loading mods:', error)
        setMods([])
      } finally {
        setIsLoading(false)
      }
    }

    loadMods()
  }, [query, game, category, sortBy, sortOrder])

  // 处理搜索
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    updateURLParams()
  }

  // 更新 URL 参数
  const updateURLParams = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    if (selectedGame !== 'All') params.set('game', selectedGame)
    if (selectedCategory !== 'All') params.set('category', selectedCategory)
    params.set('sortBy', selectedSortBy)
    params.set('sortOrder', selectedSortOrder)

    router.push(`/mods?${params.toString()}`)
  }

  // 处理筛选变化
  const handleFilterChange = () => {
    updateURLParams()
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
          <span className="text-gray-900">Mods</span>
        </div>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Mods</h1>
        <p className="text-gray-600">
          Discover amazing mods for your favorite games
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mods by title, description, or tags..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Game Filter */}
          <div>
            <label htmlFor="game" className="block text-sm font-medium text-gray-700 mb-2">
              Game
            </label>
            <select
              id="game"
              value={selectedGame}
              onChange={(e) => {
                setSelectedGame(e.target.value)
                handleFilterChange()
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {GAMES.map((gameOption) => (
                <option key={gameOption} value={gameOption}>
                  {gameOption}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value)
                handleFilterChange()
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {CATEGORIES.map((categoryOption) => (
                <option key={categoryOption} value={categoryOption}>
                  {categoryOption}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <div className="flex gap-2">
              <select
                id="sortBy"
                value={selectedSortBy}
                onChange={(e) => {
                  setSelectedSortBy(e.target.value as 'downloads' | 'date' | 'title')
                  handleFilterChange()
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="downloads">Downloads</option>
                <option value="date">Date</option>
                <option value="title">Title</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  setSelectedSortOrder(selectedSortOrder === 'asc' ? 'desc' : 'asc')
                  handleFilterChange()
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                title={selectedSortOrder === 'asc' ? 'Ascending' : 'Descending'}
              >
                {selectedSortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        {isLoading ? (
          <div className="text-center py-12">
            <div className="text-gray-500">Loading mods...</div>
          </div>
        ) : mods.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No mods found</h2>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filters
            </p>
            <Link
              href="/mods"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Clear all filters
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Found {mods.length} mod{mods.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          </>
        )}
      </div>
    </div>
  )
}

