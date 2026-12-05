import { MongoClient, Db } from 'mongodb'

interface Cached {
  conn: MongoClient | null
  promise: Promise<MongoClient> | null
}

declare global {
  var mongo: Cached | undefined
}

const cached: Cached = global.mongo || { conn: null, promise: null }

if (!global.mongo) {
  global.mongo = cached
}

export class DatabaseConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DatabaseConfigError'
  }
}

/**
 * Env vars are checked here, not at import time, so a missing variable
 * becomes a clean 500 from the API route instead of a crashed module.
 */
export async function connectToDatabase(): Promise<{
  client: MongoClient
  db: Db
}> {
  const uri = process.env.MONGODB_URI
  const dbName = process.env.MONGODB_DB

  if (!uri) {
    throw new DatabaseConfigError('MONGODB_URI is not set. Define it in .env.local.')
  }
  if (!dbName) {
    throw new DatabaseConfigError('MONGODB_DB is not set. Define it in .env.local.')
  }

  if (cached.conn) {
    return { client: cached.conn, db: cached.conn.db(dbName) }
  }

  if (!cached.promise) {
    cached.promise = MongoClient.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    })
  }

  try {
    cached.conn = await cached.promise
  } catch (e) {
    cached.promise = null
    throw e
  }

  return { client: cached.conn, db: cached.conn.db(dbName) }
}

export async function getDatabase(): Promise<Db> {
  const { db } = await connectToDatabase()
  return db
}
