import { client } from "./redis.connection.js";
class redisservice {
    constructor() { }
    keyForOtp({ email, otptype }) {
        return `OTP::${email}::${otptype}`;
    }
    keyofNOofOtp({ email, otptype }) {
        return `OTP::${email}::${otptype}::No`;
    }
    keyofBlockOtp({ email, otptype }) {
        return `OTP::${email}::${otptype}::block`;
    }
    async set({ key, value, extype = "EX", exvalue }) {
        return await client.set(key, value, { expiration: { type: extype, value: Math.floor(exvalue) } });
    }
    async incr(key) {
        return await client.incr(key);
    }
    async decr(key) {
        return await client.decr(key);
    }
    async get(key) {
        return await client.get(key);
    }
    async mget(keys) {
        return await client.mGet(keys);
    }
    async ttl(keys) {
        return await client.ttl(keys);
    }
    async exists(keys) {
        return await client.exists(keys);
    }
    async presist(keys) {
        return await client.persist(keys);
    }
    async del(keys) {
        return await client.del(keys);
    }
    async update(key, value) {
        if (!await client.exists(key)) {
            return 0;
        }
        await client.set(key, value);
        return 1;
    }
}
export default new redisservice();
