import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function checkAuth(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;
    let token: string;

    if (!authHeader?.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Provide bearer token' });
        return;
    }
    token = authHeader.slice(7).trim();
    if (!token) {
        res.status(401).json({ error: 'Invalid token' });
        return;
    }

    jwt.verify(token, env.jwtSecret, (err, decoded) => {
        if (err) {
            res.status(401).json({ error: 'Invalid token' });
            return;
        }
        if (err || !decoded || typeof decoded === 'string'){
            res.status(401).json({ error: 'Invalid token' });
            return;
        }
        res.locals.tokenPayload = decoded;
        next();
    });
}

