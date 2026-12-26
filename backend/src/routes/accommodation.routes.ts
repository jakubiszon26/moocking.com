import { Router } from 'express';
import { getAccommodation } from '../controllers/accommodation.controller.js';
import {validateParams} from "../middleware/validate.js";
import {accommodationIdParamSchema} from "../schemas/accommodation.schema.js";

export const accommodationRouter = Router();

accommodationRouter.get('/:id', validateParams(accommodationIdParamSchema), getAccommodation);
