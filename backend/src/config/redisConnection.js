import Redis from "ioredis";

export const redis = new Redis(process.env.REDIS_URL);

async function RedisConnection() {
  await redis.ping();
  console.log("Redis Connection Successful ✅");
}

export default RedisConnection;
