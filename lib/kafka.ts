import { Kafka } from 'kafkajs'

const brokers = (process.env.KAFKA_BROKERS || 'localhost:9092').split(',')

const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID || 'modshop-api',
  brokers,
  connectionTimeout: 10000, // 10 seconds
  requestTimeout: 30000, // 30 seconds
  retry: {
    initialRetryTime: 100,
    retries: 8,
  },
})

export const producer = kafka.producer()

// Track connection state
let isConnected = false

// Initialize producer
export async function initKafka() {
  try {
    // If already connected, return true
    if (isConnected) {
      return true
    }

    console.log('Attempting to connect to Kafka brokers:', brokers)
    await producer.connect()
    isConnected = true
    console.log('✅ Kafka producer connected')
    return true
  } catch (error: any) {
    console.error('❌ Failed to connect Kafka producer:', error)
    console.error('Error details:', {
      message: error?.message,
      stack: error?.stack,
      brokers,
    })
    isConnected = false
    return false
  }
}

export { kafka }

