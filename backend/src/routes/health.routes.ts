import { Router } from 'express';
import { z } from 'zod';
import { echoMessage, getHealth } from '../controllers/health.controller.js';
import { validateBody } from '../middleware/validate.js';

const echoSchema = z.object({
  message: z.string().trim().min(1, 'Wiadomość nie może być pusta').max(200),
});

export const healthRouter = Router();

healthRouter.get('/', getHealth);
healthRouter.post('/echo', validateBody(echoSchema), echoMessage);
