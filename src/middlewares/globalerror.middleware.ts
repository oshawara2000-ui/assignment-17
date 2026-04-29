import type { NextFunction, Request, Response } from "express";

interface IError extends Error {
    statuscode?: number
}


export function globalerrorhandlingmiddleware(
    err: IError,
    req: Request,
    res: Response,
    next: NextFunction
) {
    const statusCode = err.statuscode || 500
    res.status(statusCode).json({ err: err.message, cause: err.cause, stack: err.stack, errmsg: JSON.stringify(err) })
}


