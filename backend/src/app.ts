import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env.js';
import { prismaErrorHandler } from './middleware/error.js';
import { accommodationRouter } from './routes/accommodation.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { userRouter } from './routes/user.routes.js';

export const app = express();

// Podstawowe nagłówki bezpieczeństwa (CSP, X-Frame-Options przeciw osadzaniu w iframe itd.)
app.use(
  helmet({
    frameguard: { action: 'deny' },
  }),
);

app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  }),
);

// Rate limiting — ochrona przed nadmierną liczbą żądań
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', apiLimiter);

app.use(express.json({ limit: '100kb' }));

// Przykładowy endpoint boilerplate
app.use('/api/health', healthRouter);
app.use('/api/user', userRouter);
app.use('/api/accommodations', accommodationRouter);
// TODO: Tutaj podepniesz swoje docelowe routery:
// app.use('/api/auth', authRouter);
// app.use('/api/offers', offersRouter);
// app.use('/api/bookings', bookingsRouter);
// app.use('/api/users', usersRouter);
// app.use('/api/reviews', reviewsRouter);
// app.use('/api/favorites', favoritesRouter);

// 404 fallback
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

// Obsługa znanych błędów Prisma (P2002 -> 409, P2025 -> 404, P2003 -> 400)
app.use(prismaErrorHandler);

// Globalny handler błędów
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});
