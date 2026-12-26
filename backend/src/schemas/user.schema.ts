import {z} from 'zod';

export const registerSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, 'Username must be at least 3 characters long')
        .max(30, 'Username must be at most 30 characters long')
        .regex(/^[a-zA-Z0-9_.-]+$/, 'Username can only contain letters (A-Z, a-z), digits, underscores, periods and hyphens'),
    email: z.string().trim().toLowerCase().email('Invalid email address'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters long')
        .max(128, 'Password must be at most 128 characters long')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/\d/, 'Password must contain at least one digit')
        .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
    firstName: z
        .string()
        .trim()
        .min(2, 'First name must be at least 2 characters long')
        .max(60, 'First name must be at most 60 characters long'),
    lastName: z
        .string()
        .trim()
        .min(2, 'Last name must be at least 2 characters long')
        .max(60, 'Last name must be at most 60 characters long'),
    dialCode: z
        .string()
        .trim()
        .regex(/^\+\d{1,4}$/, 'Dial code must start with + followed by 1 to 4 digits (e.g. +48)'),
    phoneNumber: z
        .string()
        .trim()
        .regex(/^\d{6,15}$/, 'Phone number must contain 6 to 15 digits'),
    country: z
        .string()
        .trim()
        .min(2, 'Country name must be at least 2 characters long')
        .max(60, 'Country name must be at most 60 characters long'),
});

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().email('Invalid email address'),
    password: z.string().min(1, 'Password is required').max(128),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;