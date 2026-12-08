import express from "express";

import LoginVerify from "../middleware/login.js";

import { signInController, logInController } from "../controller/authentication.js";

const signInRoute = express.Router()
const logInRoute = express.Router()


signInRoute.post('/authentication/signin', signInController)
logInRoute.post('/authentication/login',LoginVerify, logInController)

export { signInRoute, logInRoute }