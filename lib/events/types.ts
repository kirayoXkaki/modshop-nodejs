export type EventType = 
  | 'mod.downloaded'
  | 'mod.donated'
  | 'mod.uploaded'
  | 'user.viewed'
  | 'user.searched'

export interface BaseEvent {
  eventId: string
  eventType: EventType
  timestamp: string
  userId?: string
  modId?: string
  metadata: Record<string, any>
}

export interface ModDownloadedEvent extends BaseEvent {
  eventType: 'mod.downloaded'
  userId: string
  modId: string
  metadata: {
    ipAddress?: string
    userAgent?: string
    game: string
    category: string
  }
}

export interface ModDonatedEvent extends BaseEvent {
  eventType: 'mod.donated'
  userId: string
  modId: string
  authorId: string
  metadata: {
    amount: number
    anonymous: boolean
    message?: string
  }
}

export interface ModUploadedEvent extends BaseEvent {
  eventType: 'mod.uploaded'
  authorId: string
  modId: string
  metadata: {
    title: string
    game: string
    category: string
    tags: string[]
  }
}

export interface UserViewedEvent extends BaseEvent {
  eventType: 'user.viewed'
  userId: string
  modId: string
  metadata: {
    viewDuration?: number
    scrollDepth?: number
  }
}

export interface UserSearchedEvent extends BaseEvent {
  eventType: 'user.searched'
  userId: string
  metadata: {
    query: string
    filters?: {
      game?: string
      category?: string
    }
    resultsCount: number
  }
}

export type ModShopEvent = 
  | ModDownloadedEvent
  | ModDonatedEvent
  | ModUploadedEvent
  | UserViewedEvent
  | UserSearchedEvent

