
import bcrypt from "bcrypt"
import { SALT_ROUNDS } from "../../config/config.service.js";

export async function hashing({data,rounds=SALT_ROUNDS}:{data:string;rounds?:number}) {
  return  await bcrypt.hash(data,rounds)
}

export async function comparing({userpassword,hashedpassword}:{userpassword:string,hashedpassword:string}) {
  return  await bcrypt.compare(userpassword,hashedpassword)
}
