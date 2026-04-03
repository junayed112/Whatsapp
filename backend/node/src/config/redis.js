import Redis from 'ioredis';

const redis = new Redis({
  host:     process.env.REDIS_HOST     || 'localhost',
  port:     parseInt(process.env.REDIS_PORT || '6379'),
  password: process.env.REDIS_PASSWORD || undefined,
  retryStrategy: (times) => Math.min(times * 100, 3000),
});

redis.on('connect',    () => console.log('Redis connected'));
redis.on('error', (e) => console.error('Redis error:', e));

export default redis;
