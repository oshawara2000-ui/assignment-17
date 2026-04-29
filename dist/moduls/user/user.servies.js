import redisService from "../../DB/redis/redis.service.js";
import userRepo from "../../DB/repo/user.repo.js";
class userservice {
    _redismethods = redisService;
    _usermodel = userRepo;
    async logout(userid, tokendata, logoutoptions) {
        if (logoutoptions == "all") {
            const result = await this._usermodel.updateone({ filter: { _id: userid }, update: { changecredittime: new Date() } });
            return result;
        }
        else {
            await this._redismethods.set({
                key: `blacklisttoken::${userid}::${tokendata.jti}`,
                value: tokendata.jti,
                extype: "EX",
                exvalue: (60 * 60 * 24 * 365) - (Date.now() / 1000 - tokendata.iat)
            });
        }
    }
}
export default new userservice();
