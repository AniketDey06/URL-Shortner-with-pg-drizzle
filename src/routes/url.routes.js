import { Router } from "express";
import { createShortURL, redirectToURL } from "../controllers/url.controllers.js";
import { authenticationMiddleware, ensureAuthenticated } from '../middlewares/auth.middleware.js'

const urlRouter = Router()

urlRouter.post('/shorten', authenticationMiddleware, ensureAuthenticated, createShortURL)
urlRouter.get('/:shortCode', redirectToURL)

export {
    urlRouter
}