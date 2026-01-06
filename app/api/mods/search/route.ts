import { NextResponse } from 'next/server'
import { searchMods } from '@/lib/mockData'
import { publishUserSearched } from '@/lib/events/producers'

/**
 * 搜索和筛选 Mods
 * GET /api/mods/search?q=query&game=Minecraft&category=Weapon&sortBy=downloads&sortOrder=desc
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    
    const query = searchParams.get('q') || undefined
    const game = searchParams.get('game') || undefined
    const category = searchParams.get('category') || undefined
    const sortBy = (searchParams.get('sortBy') as 'downloads' | 'date' | 'title') || 'downloads'
    const sortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc'

    // 搜索 Mods
    const mods = searchMods({
      query,
      game: game === 'All' ? undefined : game,
      category: category === 'All' ? undefined : category,
      sortBy,
      sortOrder,
    })

    // 发布搜索事件到 Kafka（如果有搜索查询）
    if (query) {
      try {
        await publishUserSearched({
          userId: 'anonymous', // 之后会从认证系统获取
          metadata: {
            query,
            filters: {
              game: game === 'All' ? undefined : game,
              category: category === 'All' ? undefined : category,
            },
            resultsCount: mods.length,
          },
        })
      } catch (kafkaError) {
        // Kafka 错误不影响搜索流程，只记录日志
        console.error('Failed to publish user.searched event:', kafkaError)
      }
    }

    return NextResponse.json({
      success: true,
      mods,
      count: mods.length,
    })
  } catch (error: any) {
    console.error('Search mods error:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error?.message || String(error),
      },
      { status: 500 }
    )
  }
}

