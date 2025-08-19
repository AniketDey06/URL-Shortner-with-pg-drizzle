import { nanoid } from 'nanoid'

import { db } from "../db/index.js"
import { urlsTable } from "../models/index.js"
import { shorntenPostRequstBodySchema } from "../validation/requset.validation.js"

export const createShortURL = async (req, res) => {
    const userID = req.user?.id

    if (!userID) {
        return res.status(401).json({ error: 'You Must be logged in to access this' })
    }

    const validationResult = await shorntenPostRequstBodySchema.safeParseAsync(req.body)
    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() })
    }

    const { url, code } = validationResult.data

    const shortCode = code ?? nanoid(6)

    const [result] = await db.insert(urlsTable).values({
        shortCode,
        targetURL: url,
        userId: req.user.id,
    }).returning({
        id: urlsTable.id,
        shortCode: urlsTable.shortCode,
        targetURL: urlsTable.targetURL
    })

    return res.status(201).json({
        id: result.id,
        shortCode: result.shortCode,
        targetURL: result.targetURL
    })
}