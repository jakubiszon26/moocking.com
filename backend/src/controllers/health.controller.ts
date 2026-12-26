import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

/**
 * Przykładowy endpoint sprawdzający działanie API oraz połączenie z PostgreSQL.
 */
export async function getHealth(_req: Request, res: Response): Promise<void> {
  let database: 'connected' | 'disconnected' = 'disconnected';

  try {
    await prisma.$queryRaw`SELECT 1`;
    database = 'connected';
  } catch {
    database = 'disconnected';
  }

  res.status(200).json({
    status: 'ok',
    service: 'moocking-backend',
    database,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Przykładowy endpoint POST demonstrujący działanie middleware walidacji Zod.
 */
export function echoMessage(req: Request, res: Response): void {
  const { message } = req.body as { message: string };

  res.status(200).json({
    echo: message,
    receivedAt: new Date().toISOString(),
  });
}
