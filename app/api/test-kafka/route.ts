import { NextResponse } from 'next/server'
import { initKafka } from '@/lib/kafka'
import { publishModDownloaded } from '@/lib/events/producers'

/**
 * 测试 Kafka 事件生产者
 * GET /api/test-kafka
 */
export async function GET() {
  try {
    // 初始化 Kafka 连接
    const connected = await initKafka()
    if (!connected) {
      return NextResponse.json(
        { error: 'Failed to connect to Kafka' },
        { status: 500 }
      )
    }

    // 发布一个测试事件
    const success = await publishModDownloaded({
      userId: 'test-user-123',
      modId: 'test-mod-456',
      metadata: {
        ipAddress: '127.0.0.1',
        userAgent: 'Test Agent',
        game: 'Minecraft',
        category: 'weapon',
      },
    })

    if (success) {
      return NextResponse.json({
        success: true,
        message: 'Test event published successfully',
      })
    } else {
      return NextResponse.json(
        { error: 'Failed to publish event' },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Test Kafka error:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error?.message || String(error),
        stack: process.env.NODE_ENV === 'development' ? error?.stack : undefined
      },
      { status: 500 }
    )
  }
}

