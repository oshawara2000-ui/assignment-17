import { createClient } from "redis";
import { REDIS_URL } from "../../config/config.service.js";


export const client = createClient({
 url:REDIS_URL
});

export async function testredisconnection() {
    try {
        await client.connect()
        console.log("redis connected");
        
    } catch (error) {
        console.log("resis failed",error);
        
    }
}
