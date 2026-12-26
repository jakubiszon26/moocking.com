import {hash, verify} from 'argon2';
import type {NextFunction, Request, Response} from 'express';
import {prisma} from '../lib/prisma.js';
import type {LoginInput, RegisterInput} from '../schemas/user.schema.js';
import jwt from "jsonwebtoken";
import {env} from "../config/env.js";

export function generateToken(
    userId: number,
    roleId: number,
    role: string
): string {

    return (jwt.sign({userId, roleId, role}, env.jwtSecret, {expiresIn: env.jwtExpiresIn}));
}

export async function registerUser(req: Request, res: Response): Promise<void> {
    const body = req.body as RegisterInput;
    try {
        const user = await prisma.user.create({
            data: {
                username: body.username,
                email: body.email,
                passwordHash: await hash(body.password),
                firstName: body.firstName,
                lastName: body.lastName,
                country: body.country,
                dialCode: body.dialCode,
                phoneNumber: body.phoneNumber,
                role: {connect: {name: 'client'}},
            },
            omit: {passwordHash: true},
            include: {role: true}
        });

        res.status(201).json({
            "status": "success",
            "message": "Successfully registered",
            "token": generateToken(user.id, user.roleId, user.role.name)
        });
    } catch (err) {
        res.status(400).json({"error": "There was a problem registering your account"});
        console.log(err);
    }
}

export async function loginUser(
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> {
    const body = req.body as LoginInput;

    try {
        const user = await prisma.user.findUnique({
            where: {email: body.email},
            include: {role: true},
        });

        if (!user || !(await verify(user.passwordHash, body.password))) {
            res.status(401).json({error: 'Incorrect login or password'});
            return;
        }

        res.status(200).json({
            status: 'success',
            token: generateToken(user.id, user.role.id, user.role.name),
        });
    } catch (err) {
        next(err);
    }
}

export async function getUserProfile(_req: Request, res: Response, next: NextFunction): Promise<void> {
    const {userId} = res.locals.tokenPayload;
    try {
      const user = await prisma.user.findUnique({
        where: {id: userId}, omit: {passwordHash: true},
        include: {
          role: true,
        }
      })

      if (!user) {
        res.status(404).json({
          "error": "could not find user"
        })
        return;
      }
      res.status(200).json({
        "username": user.username,
        "email": user.email,
        "dialCode": user.dialCode,
        "phoneNumber": user.phoneNumber,
        "country": user.country,
        "firstName": user.firstName,
        "lastName": user.lastName,
        "role": user.role.name,
      })
    }
    catch (err) {
     next(err);
    }
}
