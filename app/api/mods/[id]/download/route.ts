import { NextResponse } from 'next/server'
import { publishModDownloaded } from '@/lib/events/producers'
import { mods, getModById } from '@/lib/mockData'

/**
 * 下载 Mod
 * GET /api/mods/[id]/download
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const modId = params.id
    const mod = getModById(modId)

    if (!mod) {
      return NextResponse.json(
        { error: 'Mod not found' },
        { status: 404 }
      )
    }

    // 更新下载计数
    mod.downloadCount = (mod.downloadCount || 0) + 1

    // 获取请求信息（用于 Kafka 事件）
    const headers = request.headers
    const ipAddress = headers.get('x-forwarded-for') || 
                     headers.get('x-real-ip') || 
                     'unknown'
    const userAgent = headers.get('user-agent') || 'unknown'

    // 发布 Kafka 事件（异步，不阻塞下载）
    publishModDownloaded({
      userId: 'anonymous', // 之后会从认证系统获取
      modId: mod.id,
      metadata: {
        ipAddress,
        userAgent,
        game: mod.game,
        category: mod.category,
      },
    }).catch((error) => {
      console.error('Failed to publish mod.downloaded event:', error)
    })

    // 返回下载信息
    // 注意：实际文件下载功能将在后续实现
    // 目前返回一个占位符 URL
    return NextResponse.json({
      success: true,
      downloadUrl: `/api/mods/${modId}/file`, // 占位符，后续实现
      downloadCount: mod.downloadCount,
      message: 'Download initiated',
    })
  } catch (error: any) {
    console.error('Download mod error:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error?.message || String(error),
      },
      { status: 500 }
    )
  }
}

