import { Redis } from "ioredis";

const REDIS_URL = process.env.REDIS_URL;

if (!REDIS_URL) {
  throw new Error("REDIS_URL is missing from environment variables");
}

export const redis = new Redis(REDIS_URL);

async function RedisConnection(): Promise<void> {
  await redis.ping();
  console.log("Redis Connection Successful ✅");
}

export default RedisConnection;
