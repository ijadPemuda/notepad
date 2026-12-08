import dotenv from 'dotenv'
dotenv.config()
import type { Request, Response } from "express";
import Jwt from 'jsonwebtoken'
import { signInService, logInService } from '../services/authentication.js'

type signInPayload = {
    username: string,
    email: string,
    password: string,
    rememberMe: boolean | false
}

type loginPayload = {
    email: string,
    password: string,
    rememberMe: boolean | false
}

type decodedType = {
    id: string,
    email: string,
    username: string
}

export const signInController = async (req: Request<{}, {}, signInPayload>, res: Response) => {
    const payload = req.body

    try {
        const response = await signInService(payload)

        if (!response.ok) {
            return res.status(400).json({
                message: response.message
            })
        }

        return res.status(200).json({
            message: 'Berhasil Daftar'
        })
    } catch (err: any) {
        console.log(err.message)
        return res.status(500).json({
            message: 'Kesalahan Internal Server'
        })
    }
}

export const logInController = async (req: Request<{}, {}, loginPayload>, res: Response) => {
    const payload = req.body

    try {
        const token = await logInService(payload)

        const decoded = Jwt.verify(token, process.env.JWT_SECRET!) as decodedType

        return res.status(200).json({
            message: 'Berhasil Login',
            token,
            userId: decoded.id,
            username: decoded.username,
            email: decoded.email
        })
    } catch (err: any) {
        return res.status(500).json({
            message: err.message
        })
    }
}