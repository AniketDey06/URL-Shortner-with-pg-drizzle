import { z } from "zod";

export const signupPostRequstBodySchema = z.object({
    firstname: z.string(),
    lastname: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(3),
})

export const loginPostRequstBodySchema = z.object({
    email: z.string().email(),
    password: z.string().min(3),
})

export const shorntenPostRequstBodySchema = z.object({
    url: z.string().url(),
    code: z.string().optional(), 
})
