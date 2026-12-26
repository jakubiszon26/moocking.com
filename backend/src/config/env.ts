import path from 'node:path';
import dotenv from 'dotenv';
import type { SignOptions } from 'jsonwebtoken';

// Wczytaj .env z głównego katalogu repozytorium (a następnie ewentualny backend/.env)
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: requireEnv('JWT_SECRET'),
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN ?? '7d') as SignOptions['expiresIn'],
  algoliaAppId: process.env.ALGOLIA_APP_ID ?? '',
  algoliaAdminApiKey: process.env.ALGOLIA_ADMIN_API_KEY ?? '',
  algoliaIndexName: process.env.ALGOLIA_INDEX_NAME ?? 'moocking_offers',
};
