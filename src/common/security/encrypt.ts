
import CryptoJS from "crypto-js";
import { ENCRYPTION_KEY } from "../../config/config.service.js";


export function encryption({ value, key = ENCRYPTION_KEY }:{ value:string; key? :string}) {
    return CryptoJS.AES.encrypt(value, key).toString()
}

export function decryption({data,key=ENCRYPTION_KEY}:{data:string;key?:string}) {
    const bytes = CryptoJS.AES.decrypt(data,key );
    const originalphone = bytes.toString(CryptoJS.enc.Utf8);
    return originalphone
}