import express from "express"
import { loginUser,regsiterUser } from "../controllers/userController.js"

const userRouter = express.Router()

userRouter.post("/register",regsiterUser)
userRouter.post("/login",loginUser)

export default userRouter;