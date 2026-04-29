import dotenv from "dotenv";
import path from "path";
export const NODE_ENV = process.env.NODE_ENV || "dev";
const envpath = {
    dev: path.resolve("./.env.dev"),
    prod: path.resolve("./config/.env.prod")
};
dotenv.config({ path: envpath.dev }); //node_env ya2ma dev ya2ma prod
export const serverport = process.env.PORT || 3003;
export const DB_URL = process.env.DB_URL;
export const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;
export const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
export const TOKEN_KEY_USER_ACCESS = process.env.TOKEN_KEY_USER_ACCESS;
export const TOKEN_KEY_ADMIN_ACCESS = process.env.TOKEN_KEY_ADMIN_ACCESS;
export const TOKEN_KEY_USER_REFRESH = process.env.TOKEN_KEY_USER_REFRESH;
export const TOKEN_KEY_ADMIN_REFRESH = process.env.TOKEN_KEY_ADMIN_REFRESH;
export const CLIENT_ID = process.env.CLIENT_ID;
export const REDIS_URL = process.env.REDIS_URL;
export const MAIL_PASS = process.env.MAIL_PASS;
export const MAIL_USER = process.env.MAIL_USER;
