import { TOKEN_KEY_ADMIN_ACCESS, TOKEN_KEY_ADMIN_REFRESH, TOKEN_KEY_USER_ACCESS, TOKEN_KEY_USER_REFRESH } from "../../config/config.service.js";
import { RoleEnum } from "../enums/user.enums.js";
import jwt, {} from "jsonwebtoken";
import { randomUUID } from 'crypto';
import { tokentypeenum } from "../enums/token.enum.js";
class tokenservie {
    constructor() { }
    getthesignature(role = RoleEnum.user) {
        let access_signature = "";
        let refresh_signature = "";
        switch (role) {
            case RoleEnum.user:
                return {
                    access_signature: TOKEN_KEY_USER_ACCESS,
                    refresh_signature: TOKEN_KEY_USER_REFRESH
                };
            case RoleEnum.admin:
                return {
                    access_signature: TOKEN_KEY_ADMIN_ACCESS,
                    refresh_signature: TOKEN_KEY_ADMIN_REFRESH
                };
            default:
                throw new Error(`Invalid role: ${role}`);
        }
    }
    generatetoken({ payload = {}, signature, options = {} }) {
        if (!signature) {
            throw new Error("JWT signature missing");
        }
        const token = jwt.sign(payload, signature, options);
        return token;
    }
    decodetoken(token) {
        return jwt.decode(token);
    }
    verifytoken({ token, signature }) {
        return jwt.verify(token, signature);
    }
    generateaccessandrefreshtokens(user) {
        const { access_signature, refresh_signature } = this.getthesignature(user.role);
        const tokenid = randomUUID();
        const access_token = this.generatetoken({
            signature: access_signature,
            options: {
                subject: user._id.toString(),
                expiresIn: 60 * 15,
                audience: [String(user.role), tokentypeenum.access],
                jwtid: tokenid
            }
        });
        const refresh_token = this.generatetoken({
            signature: refresh_signature, options: {
                subject: user._id.toString(),
                expiresIn: "1y",
                audience: [String(user.role), tokentypeenum.refresh],
                jwtid: tokenid
            }
        });
        const result = { access_token, refresh_token };
        return result;
    }
}
export default new tokenservie();
