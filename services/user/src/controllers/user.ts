import type { Request, Response } from 'express';

export const loginUser = async (req: Request, res: Response) => {
    try {
        const {email, name, image} = req.body
    } catch(err: any) {
        console.log(`Err Logging in: ${err.message}`)
        res.status(500).json({
            message: err.message
        })
    }
}