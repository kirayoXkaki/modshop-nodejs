import { producer, initKafka } from '../kafka'
import type { ModShopEvent } from './types'

/**
 * 发布事件到 Kafka
 */
export async function publishEvent(event: ModShopEvent) {
  try {
    // 确保 Kafka producer 已连接
    const connected = await initKafka()
    if (!connected) {
      console.warn('⚠️ Kafka not connected, skipping event:', event.eventType)
      return false
    }

    // 将事件类型转换为主题名称（mod.downloaded -> mod-downloaded）
    const topic = event.eventType.replace('.', '-')
    
    await producer.send({
      topic,
      messages: [
        {
          key: event.userId || event.modId || 'anonymous',
          value: JSON.stringify(event),
        },
      ],
    })
    
    console.log(`✅ Event published: ${event.eventType}`, { 
      eventId: event.eventId,
      topic 
    })
    return true
  } catch (error) {
    console.error('❌ Error publishing event:', error)
    return false
  }
}

/**
 * 发布 Mod 下载事件
 */
export async function publishModDownloaded(data: {
  userId: string
  modId: string
  metadata: {
    ipAddress?: string
    userAgent?: string
    game: string
    category: string
  }
}) {
  const event: ModShopEvent = {
    eventId: crypto.randomUUID(),
    eventType: 'mod.downloaded',
    timestamp: new Date().toISOString(),
    userId: data.userId,
    modId: data.modId,
    metadata: data.metadata,
  }
  
  return await publishEvent(event)
}

/**
 * 发布 Mod 打赏事件
 */
export async function publishModDonated(data: {
  userId: string
  modId: string
  authorId: string
  metadata: {
    amount: number
    anonymous: boolean
    message?: string
  }
}) {
  const event: ModShopEvent = {
    eventId: crypto.randomUUID(),
    eventType: 'mod.donated',
    timestamp: new Date().toISOString(),
    userId: data.userId,
    modId: data.modId,
    authorId: data.authorId,
    metadata: data.metadata,
  }
  
  return await publishEvent(event)
}

/**
 * 发布 Mod 上传事件
 */
export async function publishModUploaded(data: {
  authorId: string
  modId: string
  metadata: {
    title: string
    game: string
    category: string
    tags: string[]
  }
}) {
  const event: ModShopEvent = {
    eventId: crypto.randomUUID(),
    eventType: 'mod.uploaded',
    timestamp: new Date().toISOString(),
    authorId: data.authorId,
    modId: data.modId,
    metadata: data.metadata,
  }
  
  return await publishEvent(event)
}

/**
 * 发布用户浏览事件
 */
export async function publishUserViewed(data: {
  userId: string
  modId: string
  metadata: {
    viewDuration?: number
    scrollDepth?: number
  }
}) {
  const event: ModShopEvent = {
    eventId: crypto.randomUUID(),
    eventType: 'user.viewed',
    timestamp: new Date().toISOString(),
    userId: data.userId,
    modId: data.modId,
    metadata: data.metadata,
  }
  
  return await publishEvent(event)
}

/**
 * 发布用户搜索事件
 */
export async function publishUserSearched(data: {
  userId: string
  metadata: {
    query: string
    filters?: {
      game?: string
      category?: string
    }
    resultsCount: number
  }
}) {
  const event: ModShopEvent = {
    eventId: crypto.randomUUID(),
    eventType: 'user.searched',
    timestamp: new Date().toISOString(),
    userId: data.userId,
    metadata: data.metadata,
  }
  
  return await publishEvent(event)
}

