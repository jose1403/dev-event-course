import mongoose from "mongoose";

/**
 * The MongoDB connection string, read from environment variables.
 * We fail fast at startup if it's missing, since the app can't run without it.
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
      "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

/**
 * Shape of the cached connection object we store on the global scope.
 * `conn` holds the active Mongoose instance once connected.
 * `promise` holds the in-flight connection promise while connecting,
 * so concurrent calls don't trigger multiple connection attempts.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

/**
 * In development, Next.js clears the Node.js module cache on every request
 * (due to hot reloading), which would normally create a new database
 * connection every time. To prevent this, we attach the cached connection
 * to the global object, which persists across module reloads.
 *
 * We extend the global type here (instead of using `any`) to keep this
 * fully type-safe.
 */
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

// Reuse the existing cache if it exists, otherwise initialize a fresh one.
const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

// Store the cache back on the global object (only relevant the first time).
global.mongooseCache = cached;

/**
 * Connects to MongoDB using Mongoose, reusing a cached connection when
 * available. This is the function you should import and call anywhere
 * you need database access (e.g. in API routes or server actions).
 *
 * @returns A promise that resolves to the active Mongoose instance.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  // If we already have an active connection, return it immediately.
  if (cached.conn) {
    return cached.conn;
  }

  // If a connection attempt is already in progress, reuse that promise
  // instead of starting a new connection.
  if (!cached.promise) {
    const options: mongoose.ConnectOptions = {
      // Disables Mongoose's buffering of commands issued before the
      // connection is established, so errors surface immediately
      // instead of silently queuing.
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI as string, options);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    // Reset the promise on failure so the next call can retry the
    // connection instead of being stuck with a rejected promise forever.
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectToDatabase;