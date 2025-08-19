import { Router } from "express";
import { createShortURL } from "../controllers/url.controllers.js";

const urlRouter = Router()

urlRouter.post('/shorten', createShortURL)

export {
    urlRouter
}