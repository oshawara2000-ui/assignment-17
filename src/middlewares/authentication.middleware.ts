// دي الميدل وير اللي بتفك التوكن و ترجعلي بيانات اليوزر او الادمن 



import CryptoJS from "crypto-js"
import { tokentypeenum } from "../common/enums/token.enum.js"
import type { NextFunction, Request, Response } from "express"
import { ConflictException } from "../common/exceptions/domain.exceptions.js"
import tokenService from "../common/security/token.service.js"
import type { JwtPayload } from "jsonwebtoken"
import type { RoleEnum } from "../common/enums/user.enums.js"
import redisService from "../DB/redis/redis.service.js"

import { ENCRYPTION_KEY } from "../config/config.service.js"
import userRepo from "../DB/repo/user.repo.js"



export function authentication(tokentypeparam = tokentypeenum.access) {
    return async (req: Request, res: Response, next: NextFunction) => {
        const { authorization } = req.headers

        const [bearer, token] = authorization!.split(' ')
        if (bearer != "Bearer") {
            throw new ConflictException("must be bearer")
        }

        if (!token) {
            throw new ConflictException("Token missing");
        }

        const decode_token = tokenService.decodetoken(token) as JwtPayload

        const aud = decode_token.aud

        if (!aud) throw new Error("aud missing")
        const [UserRole, TokenType] = Array.isArray(aud) ? aud : [aud]






        if (TokenType != tokentypeparam) {
            throw new ConflictException("invalid token type")
        }

        const { access_signature, refresh_signature } = tokenService.getthesignature(Number(UserRole) as RoleEnum)


        const signature =
            tokentypeparam == tokentypeenum.access ? access_signature : refresh_signature

        const verifedtoken = tokenService.verifytoken({ token: token, signature: signature }) as JwtPayload


        if (await redisService.get(`blacklisttoken::${verifedtoken.sub}::${verifedtoken.jti}`)) {
            throw new ConflictException("you need to login again")
        }

        const user = await userRepo.findbyid({ id: { _id: decode_token.sub } })
        if (!user) {
            throw new ConflictException("User not found")
        }


        const decryptphone = CryptoJS.AES.decrypt(user.phone, ENCRYPTION_KEY);
        const originalphone = decryptphone.toString(CryptoJS.enc.Utf8);
        user.phone = originalphone

        if (!user) {
            throw new ConflictException("account not found")
        }
        if (user.changecredittime > new Date(verifedtoken.iat! * 1000)) {
            throw new ConflictException("please login again")
        }

        req.user = user
        req.tokenpayload = verifedtoken
        next()
    }
}



