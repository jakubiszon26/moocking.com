import { Prisma } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';

export function prismaErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({ error: 'Resource already exists' });
      return;
    }

    if (err.code === 'P2025') {
      res.status(404).json({ error: 'Resource not found' });
      return;
    }

    if (err.code === 'P2003') {
      res.status(400).json({ error: 'Invalid reference' });
      return;
    }
  }

  next(err);
}
