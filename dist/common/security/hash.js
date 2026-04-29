import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../../config/config.service.js";
export async function hashing({ data, rounds = SALT_ROUNDS }) {
    return await bcrypt.hash(data, rounds);
}
export async function comparing({ userpassword, hashedpassword }) {
    return await bcrypt.compare(userpassword, hashedpassword);
}
