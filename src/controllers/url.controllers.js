import { nanoid } from 'nanoid'
import { db } from '../db/index.js'
import { urlsTable } from '../models/index.js'

import { shorntenPostRequstBodySchema } from "../validation/requset.validation.js"
import { createShortenURL, deleteUrlByIdAndUser, findUrlByShortcode, getUrlcodeByUserLogedin, updateURLbyShortcode } from '../services/url.service.js'
import { and, eq } from 'drizzle-orm'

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

export const redirectToURL = async (req, res) => {
    const code = req.params.shortCode

    const result = await findUrlByShortcode({ shortCode: code })

    if (!result) {
        return res.status(400).json({ error: 'Invalid URL' })
    }

    return res.redirect(result.targetURL);
}

export const getUrlCodes = async (req, res) => {
    const codes = await getUrlcodeByUserLogedin({ userId: req.user.id })

    return res.json({ codes })
}

export const deleteURL = async (req, res) => {
    const id = req.params.id

    const result = await deleteUrlByIdAndUser({ id, userId: req.user.id })

    return res.status(200).json({ deleted: true })
}

export const updateURL = async (req, res) => {
    const code = req.params.shortCode

    const existingURL = await findUrlByShortcode({ shortCode: code })
    if (!existingURL) {
        return res.status(404).json({ error: 'No URL found with this shortCode' })
    }
    
    const { newURL } = req.body
    if (!newURL) {
        return res.status(404).json({ error: 'new-URL Not Found' })
    }

    const result = await updateURLbyShortcode({ newURL, code })

    return res.status(200).json({ updated: true })
}