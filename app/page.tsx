import Link from 'next/link'
import ModCard from '@/components/ModCard'

// 模拟数据 - 之后会从数据库获取
const featuredMods = [
  {
    id: '1',
    title: 'Ultimate Weapon Pack',
    description: 'A comprehensive collection of powerful weapons for your adventures. Includes 50+ unique weapons with custom animations.',
    author: 'ModMaster',
    game: 'Minecraft',
    category: 'Weapon',
    downloadCount: 12543,
  },
  {
    id: '2',
    title: 'Realistic Weather System',
    description: 'Experience dynamic weather changes with realistic rain, snow, and storms. Fully customizable weather patterns.',
    author: 'WeatherGuru',
    game: 'Minecraft',
    category: 'Environment',
    downloadCount: 8921,
  },
  {
    id: '3',
    title: 'Enhanced Graphics Mod',
    description: 'Transform your game with stunning visual enhancements. Better textures, lighting, and particle effects.',
    author: 'VisualPro',
    game: 'Minecraft',
    category: 'Graphics',
    downloadCount: 15678,
  },
  {
    id: '4',
    title: 'Magic Spells Collection',
    description: 'Unleash powerful magic with 100+ unique spells. Master different schools of magic and become a powerful wizard.',
    author: 'MagicWizard',
    game: 'Minecraft',
    category: 'Magic',
    downloadCount: 9876,
  },
  {
    id: '5',
    title: 'Survival Essentials',
    description: 'Essential tools and items for survival mode. Includes advanced crafting, farming, and building tools.',
    author: 'SurvivalExpert',
    game: 'Minecraft',
    category: 'Survival',
    downloadCount: 11234,
  },
  {
    id: '6',
    title: 'Fantasy Creatures Pack',
    description: 'Add mythical creatures to your world. Dragons, unicorns, and more fantasy beasts to encounter.',
    author: 'CreatureDesigner',
    game: 'Minecraft',
    category: 'Creatures',
    downloadCount: 7654,
  },
]

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to ModShop
        </h1>
        <p className="text-xl text-gray-600">
          Discover and share amazing mods for your favorite games
        </p>
      </div>

      {/* Featured Mods Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Mods</h2>
          <Link
            href="/mods"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMods.map((mod) => (
            <ModCard key={mod.id} {...mod} />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-4xl mb-4">🎮</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Free Mods</h2>
          <p className="text-gray-600">
            All mods are free to download. No hidden fees, no subscriptions.
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-4xl mb-4">📊</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Download Stats</h2>
          <p className="text-gray-600">
            Track your mod's popularity with detailed download statistics.
          </p>
        </div>
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="text-4xl mb-4">💝</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Support Creators</h2>
          <p className="text-gray-600">
            Show appreciation to mod creators with tips and donations.
          </p>
        </div>
      </div>
    </div>
  )
}

