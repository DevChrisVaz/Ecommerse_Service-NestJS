import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export default registerAs(
  'database',
  (): TypeOrmModuleOptions => ({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    host: process.env.DATABASE_HOST || process.env.DB_HOST || 'localhost',
    port: parseInt(
      process.env.DATABASE_PORT || process.env.DB_PORT || '5432',
      10,
    ),
    username:
      process.env.DATABASE_USER || process.env.DB_USERNAME || 'postgres',
    password:
      process.env.DATABASE_PASSWORD || process.env.DB_PASSWORD || 'postgres',
    database:
      process.env.DATABASE_NAME || process.env.DB_DATABASE || 'ecommerce',
    schema: process.env.DB_SCHEMA || 'public',
    entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
    migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
    synchronize: process.env.NODE_ENV === 'development',
    logging: process.env.DB_LOGGING === 'true',
    ssl:
      process.env.DB_SSL === 'true'
        ? {
            rejectUnauthorized: false,
          }
        : false,
    poolSize: parseInt(process.env.DB_POOL_SIZE || '10', 10),
    extra: {
      max: parseInt(process.env.DB_POOL_SIZE || '10', 10),
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    },
  }),
);
