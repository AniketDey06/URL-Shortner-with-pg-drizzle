import { Router } from "express";
import { loginUser, signupUser } from "../controllers/user.controllers.js";

const userRouter = Router()

userRouter.post('/signup', signupUser)
userRouter.post('/login', loginUser)

export {
    userRouter
}