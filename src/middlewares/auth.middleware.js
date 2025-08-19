import { verifyUserToken } from "../utils/token.js"

export async function authenticationMiddleware(req, res, next) {
    const authHeader = req.headers['authorization']

    if (!authHeader) {
        return next()
    }

    if (!authHeader.startsWith('Bearer')) {
        return res.status(400).json({ error: `authorization must starts with 'Bearer'` })
    }

    const token = authHeader.split(" ")[1]
    const payload = await verifyUserToken(token)

    req.user = payload
    next()
}

export async function ensureAuthenticated(req, res, next) {
    if (!req.user|| !req.user.id) {
        return res.status(401).json({ error: 'You Must be logged in to access this' })
    }

    next()
}