import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  name: process.env.APP_NAME || 'ecommerce-service',
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  apiPrefix: process.env.API_PREFIX || 'v1',
  corsOrigins: (process.env.CORS_ORIGINS || '*').split(','),

  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
  logFormat: process.env.LOG_FORMAT || 'json',

  // Rate limiting
  rateLimitEnabled: process.env.RATE_LIMIT_ENABLED !== 'false',
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10),
  rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),

  // Cache
  cacheTtl: parseInt(process.env.CACHE_TTL || '3600', 10),

  // Features
  features: {
    subscriptions: process.env.FEATURE_SUBSCRIPTIONS !== 'false',
    b2b: process.env.FEATURE_B2B !== 'false',
  },
}));
