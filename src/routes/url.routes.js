import { Router } from "express";
import { createShortURL, deleteURL, getUrlCodes, redirectToURL, updateURL } from "../controllers/url.controllers.js";
import { authenticationMiddleware, ensureAuthenticated } from '../middlewares/auth.middleware.js'

const urlRouter = Router()

urlRouter.use(authenticationMiddleware)

urlRouter.post('/shorten', ensureAuthenticated, createShortURL)
urlRouter.get('/codes', ensureAuthenticated, getUrlCodes)
urlRouter.delete('/:id', ensureAuthenticated, deleteURL)
urlRouter.post('/update/:shortCode', ensureAuthenticated, updateURL)
urlRouter.get('/:shortCode', redirectToURL)

export {
    urlRouter
}