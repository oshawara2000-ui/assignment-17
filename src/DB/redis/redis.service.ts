import type { RedisArgument } from "redis";
import type { emailtypeenum } from "../../common/enums/email.enum.js";
import { client } from "./redis.connection.js";



class redisservice{
 constructor(){}
 
 
 
 keyForOtp({email,otptype}:{email: string; otptype: emailtypeenum}) {
    return `OTP::${email}::${otptype}`
}

 keyofNOofOtp({email,otptype}:{email: string; otptype: emailtypeenum}) {
    return `OTP::${email}::${otptype}::No`
}

 keyofBlockOtp({email,otptype}:{email: string; otptype: emailtypeenum}) {
    return `OTP::${email}::${otptype}::block`
}


 async set({key, value, extype="EX", exvalue}:{key:RedisArgument; value:number | RedisArgument; extype?: 'EX' | 'PX' | 'EXAT' | 'PXAT'; exvalue:number}) {
    return await client.set(key, value, { expiration: { type: extype, value: Math.floor(exvalue) } })
}


async incr(key:string) {
    return await client.incr(key)
}
 async decr(key:string) {
    return await client.decr(key)
}
 async get(key:string) {
    return await client.get(key)
}
 async mget(keys:string[]) {
    return await client.mGet(keys)
}


 async ttl(keys:string) {
    return await client.ttl(keys)
}
async exists(keys:string) {
    return await client.exists(keys)
}
async presist(keys:string) {
    return await client.persist(keys)
}
async del(keys:string) {
    return await client.del(keys)
}
 async update(key:string, value:string|number) {
    if (! await client.exists(key)) {
        return 0
    }
    await client.set(key, value)
    return 1
}
}

export default new redisservice()