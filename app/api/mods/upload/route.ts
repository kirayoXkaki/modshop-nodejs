import { NextResponse } from 'next/server'
import { publishModUploaded } from '@/lib/events/producers'
import { mods } from '@/lib/mockData'

/**
 * 上传 Mod
 * POST /api/mods/upload
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, game, category, tags, version } = body

    // 验证必填字段
    if (!title || !description || !game || !category || !version) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // 生成新的 Mod ID
    const modId = String(Object.keys(mods).length + 1)

    // 处理标签
    const tagArray = tags
      ? tags
          .split(',')
          .map((tag: string) => tag.trim())
          .filter((tag: string) => tag.length > 0)
      : []

    // 创建新的 Mod 对象
    const newMod = {
      id: modId,
      title,
      description,
      author: 'CurrentUser', // 之后会从认证系统获取
      authorId: 'user-1', // 之后会从认证系统获取
      game,
      category,
      downloadCount: 0,
      thumbnail: undefined,
      version,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      fileSize: '0 MB', // 文件上传功能后续实现
      tags: tagArray,
    }

    // 保存到模拟数据（之后会保存到数据库）
    mods[modId] = newMod

    // 发布 Kafka 事件
    try {
      await publishModUploaded({
        authorId: newMod.authorId,
        modId: newMod.id,
        metadata: {
          title: newMod.title,
          game: newMod.game,
          category: newMod.category,
          tags: newMod.tags,
        },
      })
    } catch (kafkaError) {
      // Kafka 错误不影响上传流程，只记录日志
      console.error('Failed to publish mod.uploaded event:', kafkaError)
    }

    return NextResponse.json({
      success: true,
      modId: newMod.id,
      message: 'Mod uploaded successfully',
    })
  } catch (error: any) {
    console.error('Upload mod error:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error?.message || String(error),
      },
      { status: 500 }
    )
  }
}

