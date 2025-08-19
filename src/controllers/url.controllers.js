import { nanoid } from 'nanoid'

import { shorntenPostRequstBodySchema } from "../validation/requset.validation.js"
import { createShortenURL } from '../services/url.service.js'

export const createShortURL = async (req, res) => {
    const validationResult = await shorntenPostRequstBodySchema.safeParseAsync(req.body)
    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() })
    }

    const { url, code } = validationResult.data

    const shortCode = code ?? nanoid(6)

    const result = await createShortenURL({
        shortCode,
        targetURL: url,
        userId: req.user.id,
    })

    return res.status(201).json({
        id: result.id,
        shortCode: result.shortCode,
        targetURL: result.targetURL
    })
}