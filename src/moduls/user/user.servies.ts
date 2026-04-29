import type { JwtPayload } from "jsonwebtoken"
import redisService from "../../DB/redis/redis.service.js"
import userRepo from "../../DB/repo/user.repo.js"
import type { Types } from "mongoose"



class userservice {
    private _redismethods = redisService
    private _usermodel = userRepo

    async logout(userid:string|Types.ObjectId, tokendata:JwtPayload, logoutoptions:string){//ana me7tag en ay token b3d ellogout tekon msh sha8ala 
        if (logoutoptions == "all") {

            const result = await this._usermodel.updateone({filter: { _id: userid }, update: { changecredittime: new Date() } })
            return result
        } else {

            await this._redismethods.set({
                key: `blacklisttoken::${userid}::${tokendata.jti}`,
                value: tokendata.jti!,
                extype: "EX",
                exvalue: (60 * 60 * 24 * 365) - (Date.now() / 1000 - tokendata.iat!)
            })
        }
    }


}


export default new userservice()