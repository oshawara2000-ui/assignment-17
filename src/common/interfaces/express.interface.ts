import type { JwtPayload } from "jsonwebtoken";
import type { IHuser } from "../../DB/models/user.model.js";

declare module "express-serve-static-core"{

     interface Request {

        user:IHuser,
        tokenpayload:JwtPayload
     }
}