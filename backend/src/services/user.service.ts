import {prisma} from "../lib/prisma.js";
import {hash} from "argon2";
import {RegisterInput} from "../schemas/user.schema.js";

export const createUser = async (userData: RegisterInput) => {
    return prisma.user.create({
        data: {
            username: userData.username,
            email: userData.email,
            passwordHash: await hash(userData.password),
            firstName: userData.firstName,
            lastName: userData.lastName,
            country: userData.country,
            dialCode: userData.dialCode,
            phoneNumber: userData.phoneNumber,
            role: {connect: {name: 'client'}},
        },
        omit: {passwordHash: true},
        include: {role: true}
    });
}

export const findUserById = async (userId: number) => {
    return prisma.user.findUnique({
        where: {id: userId}, omit: {passwordHash: true},
        include: {
            role: true,
        }
    })
}

export const findUserWithPasswordByEmail = async (email: string) => {
    return prisma.user.findUnique({
        where: {email: email},
        include: {role: true},
    });
}