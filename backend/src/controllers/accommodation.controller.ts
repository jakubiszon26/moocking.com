import type { NextFunction, Request, Response } from 'express';
import { findAccommodationById } from '../services/accommodation.service.js';

export async function getAccommodation(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const id: number = res.locals.params.id
    const accommodation = await findAccommodationById(id);
    if (!accommodation) {
      res.status(404).json({"error": 'No accommodation found with id ' + id});
      return;
    } else {
      res.status(200).json({
        ...accommodation,
      });
    }
  } catch (err) {
    next(err);
  }
}
