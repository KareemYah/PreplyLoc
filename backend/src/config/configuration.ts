export default () => ({
  port: parseInt(process.env.PORT ?? '4000', 10),
  databaseUrl: process.env.DATABASE_URL,
  redisUrl: process.env.REDIS_URL,
  jwt: {
    secret: process.env.JWT_SECRET,
    accessTtl: parseInt(process.env.ACCESS_TOKEN_TTL ?? '3600', 10),
    refreshTtl: parseInt(process.env.REFRESH_TOKEN_TTL ?? '604800', 10),
  },
  classroom: {
    dailyApiKey: process.env.DAILY_API_KEY,
  },
  payments: {
    stripeKey: process.env.STRIPE_API_KEY,
    pelecardKey: process.env.PELECARD_API_KEY,
    tranzilaKey: process.env.TRANZILA_API_KEY,
  },
  search: {
    algoliaAppId: process.env.ALGOLIA_APP_ID,
    algoliaApiKey: process.env.ALGOLIA_API_KEY,
    tutorIndex: process.env.ALGOLIA_INDEX,
  },
  messaging: {
    pusherKey: process.env.PUSHER_KEY,
    pusherSecret: process.env.PUSHER_SECRET,
    pusherAppId: process.env.PUSHER_APP_ID,
    pusherCluster: process.env.PUSHER_CLUSTER,
  },
  notifications: {
    emailFrom: process.env.EMAIL_FROM,
  },
});
