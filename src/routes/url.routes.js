import { Router } from "express";
import { createShortURL, deleteURL, getUrlCodes, redirectToURL } from "../controllers/url.controllers.js";
import { authenticationMiddleware, ensureAuthenticated } from '../middlewares/auth.middleware.js'

const urlRouter = Router()

urlRouter.post('/shorten', authenticationMiddleware, ensureAuthenticated, createShortURL)
urlRouter.get('/codes', authenticationMiddleware, ensureAuthenticated, getUrlCodes)
urlRouter.delete('/:id', authenticationMiddleware, ensureAuthenticated, deleteURL)
urlRouter.get('/:shortCode', redirectToURL)

export {
    urlRouter
}