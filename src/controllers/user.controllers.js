import { db } from "../db/index.js"
import { usersTable } from "../models/index.js"
import { loginPostRequstBodySchema, signupPostRequstBodySchema } from "../validation/requset.validation.js"
import { hasedPasswordWithSalt } from "../utils/hash.js"
import { createUser, getUserByEmail } from "../services/user.service.js"

import jwt from 'jsonwebtoken'

export const signupUser = async (req, res) => {
    const validationResult = await signupPostRequstBodySchema.safeParseAsync(req.body)

    if (!validationResult) {
        return res.status(400).json({ error: validationResult.error.format() })
    }

    const { firstname, lastname, email, password } = validationResult.data

    const existingUser = await getUserByEmail(email)
    if (existingUser) {
        return res.status(400).json({ error: `user is already there` })
    }

    const { salt, hashedPassword } = hasedPasswordWithSalt(password)
    const user = await createUser({ firstname, lastname, email, password: hashedPassword, salt })

    return res.status(201).json({ data: { userId: user.id } })
}

export const loginUser = async (req, res) => {
    const validationResult = await loginPostRequstBodySchema.safeParseAsync(req.body)

    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() })
    }

    const { email, password } = validationResult.data

    const user = await getUserByEmail(email)
    if (!user) {
        return res.status(404).json({ error: `user not exsist in the db` })
    }

    const { hashedPassword } = hasedPasswordWithSalt(password, user.salt)
    
    if (user.password !== hashedPassword) {
        return res.status(404).json({ error: `invalid password` })
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET)

    return res.json({ token })
}