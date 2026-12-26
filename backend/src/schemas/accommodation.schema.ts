import { z } from 'zod';

export const accommodationIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type AccommodationIdParam = z.infer<typeof accommodationIdParamSchema>;
