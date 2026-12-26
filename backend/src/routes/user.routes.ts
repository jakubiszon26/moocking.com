import { Router } from 'express';
import { getUserProfile, loginUser, registerUser } from '../controllers/user.controller.js';
import { validateBody } from '../middleware/validate.js';
import { checkAuth } from '../middleware/auth.js';
import { loginSchema, registerSchema } from '../schemas/user.schema.js';

export const userRouter = Router();

userRouter.get('/profile',checkAuth, getUserProfile);
userRouter.post('/register', validateBody(registerSchema), registerUser);
userRouter.post('/login', validateBody(loginSchema), loginUser);
