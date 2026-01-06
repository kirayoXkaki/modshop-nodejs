// 模拟数据存储 - 之后会使用数据库
export const mods: Record<string, any> = {
  '1': {
    id: '1',
    title: 'Ultimate Weapon Pack',
    description: 'A comprehensive collection of powerful weapons for your adventures. Includes 50+ unique weapons with custom animations, special effects, and detailed textures. Perfect for players who want to enhance their combat experience with a wide variety of weapons.',
    author: 'ModMaster',
    authorId: 'author-1',
    game: 'Minecraft',
    category: 'Weapon',
    downloadCount: 12543,
    thumbnail: undefined,
    version: '1.2.0',
    createdAt: '2024-01-15',
    updatedAt: '2024-02-20',
    fileSize: '45.2 MB',
    tags: ['weapon', 'combat', 'adventure', 'pvp'],
  },
  '2': {
    id: '2',
    title: 'Realistic Weather System',
    description: 'Experience dynamic weather changes with realistic rain, snow, and storms. Fully customizable weather patterns that affect gameplay and visuals.',
    author: 'WeatherGuru',
    authorId: 'author-2',
    game: 'Minecraft',
    category: 'Environment',
    downloadCount: 8921,
    thumbnail: undefined,
    version: '2.1.3',
    createdAt: '2024-01-10',
    updatedAt: '2024-02-18',
    fileSize: '12.8 MB',
    tags: ['weather', 'environment', 'realistic', 'immersion'],
  },
  '3': {
    id: '3',
    title: 'Enhanced Graphics Mod',
    description: 'Transform your game with stunning visual enhancements. Better textures, lighting, and particle effects.',
    author: 'VisualPro',
    authorId: 'author-3',
    game: 'Minecraft',
    category: 'Graphics',
    downloadCount: 15678,
    thumbnail: undefined,
    version: '3.0.1',
    createdAt: '2024-01-05',
    updatedAt: '2024-02-22',
    fileSize: '128.5 MB',
    tags: ['graphics', 'visual', 'texture', 'lighting'],
  },
}

export function getModById(id: string) {
  return mods[id] || null
}

/**
 * 获取所有 Mods
 */
export function getAllMods() {
  return Object.values(mods)
}

/**
 * 搜索和筛选 Mods
 */
export function searchMods(filters: {
  query?: string
  game?: string
  category?: string
  sortBy?: 'downloads' | 'date' | 'title'
  sortOrder?: 'asc' | 'desc'
}) {
  let results = Object.values(mods)

  // 搜索查询（标题、描述、标签）
  if (filters.query) {
    const query = filters.query.toLowerCase()
    results = results.filter((mod) => {
      const titleMatch = mod.title?.toLowerCase().includes(query)
      const descMatch = mod.description?.toLowerCase().includes(query)
      const tagsMatch = mod.tags?.some((tag: string) => 
        tag.toLowerCase().includes(query)
      )
      return titleMatch || descMatch || tagsMatch
    })
  }

  // 筛选游戏
  if (filters.game) {
    results = results.filter((mod) => mod.game === filters.game)
  }

  // 筛选分类
  if (filters.category) {
    results = results.filter((mod) => mod.category === filters.category)
  }

  // 排序
  const sortBy = filters.sortBy || 'downloads'
  const sortOrder = filters.sortOrder || 'desc'

  results.sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case 'downloads':
        comparison = (a.downloadCount || 0) - (b.downloadCount || 0)
        break
      case 'date':
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        break
      case 'title':
        comparison = (a.title || '').localeCompare(b.title || '')
        break
    }

    return sortOrder === 'asc' ? comparison : -comparison
  })

  return results
}

export function incrementDownloadCount(id: string) {
  const mod = mods[id]
  if (mod) {
    mod.downloadCount = (mod.downloadCount || 0) + 1
    return mod.downloadCount
  }
  return null
}

// 打赏数据存储
export interface Donation {
  id: string
  modId: string
  userId: string
  userName: string
  amount: number
  anonymous: boolean
  message?: string
  createdAt: string
}

export const donations: Record<string, Donation[]> = {}

/**
 * 添加打赏记录
 */
export function addDonation(modId: string, donation: Omit<Donation, 'id' | 'createdAt'>): Donation {
  const donationId = crypto.randomUUID()
  const newDonation: Donation = {
    ...donation,
    id: donationId,
    createdAt: new Date().toISOString(),
  }

  if (!donations[modId]) {
    donations[modId] = []
  }
  donations[modId].push(newDonation)

  return newDonation
}

/**
 * 获取 Mod 的打赏列表
 */
export function getDonationsByModId(modId: string): Donation[] {
  return donations[modId] || []
}

/**
 * 获取 Mod 的总打赏金额
 */
export function getTotalDonationAmount(modId: string): number {
  const modDonations = donations[modId] || []
  return modDonations.reduce((total, donation) => total + donation.amount, 0)
}

// 用户数据存储（模拟）
export interface User {
  id: string
  username: string
  displayName: string
  avatar?: string
  bio?: string
  joinedAt: string
}

// 模拟用户数据
const users: Record<string, User> = {
  'author-1': {
    id: 'author-1',
    username: 'ModMaster',
    displayName: 'ModMaster',
    bio: 'Passionate mod creator specializing in combat and weapon mods.',
    joinedAt: '2023-06-15',
  },
  'author-2': {
    id: 'author-2',
    username: 'WeatherGuru',
    displayName: 'WeatherGuru',
    bio: 'Creating immersive environmental experiences through weather mods.',
    joinedAt: '2023-08-20',
  },
  'author-3': {
    id: 'author-3',
    username: 'VisualPro',
    displayName: 'VisualPro',
    bio: 'Enhancing game visuals one mod at a time.',
    joinedAt: '2023-05-10',
  },
}

/**
 * 获取用户信息
 */
export function getUserById(userId: string): User | null {
  return users[userId] || null
}

/**
 * 获取用户上传的所有 Mods
 */
export function getModsByAuthorId(authorId: string) {
  return Object.values(mods).filter((mod) => mod.authorId === authorId)
}

/**
 * 获取用户收到的总打赏金额（通过他们的所有 Mods）
 */
export function getTotalDonationsByAuthorId(authorId: string): number {
  const userMods = getModsByAuthorId(authorId)
  let total = 0
  
  for (const mod of userMods) {
    total += getTotalDonationAmount(mod.id)
  }
  
  return total
}

/**
 * 获取用户收到的所有打赏记录（通过他们的所有 Mods）
 */
export function getAllDonationsByAuthorId(authorId: string): Donation[] {
  const userMods = getModsByAuthorId(authorId)
  const allDonations: Donation[] = []
  
  for (const mod of userMods) {
    const modDonations = getDonationsByModId(mod.id)
    allDonations.push(...modDonations)
  }
  
  // 按时间倒序排序（最新的在前）
  allDonations.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
  
  return allDonations
}

