import redisService from "../../DB/redis/redis.service.js"
import { emailtypeenum } from "../enums/email.enum.js"
import { ConflictException } from "../exceptions/domain.exceptions.js"
import { generateOTP } from "../OTP/otp.servies.js"
import { hashing } from "../security/hash.js"
import { sendemail } from "./email.config.js"

class mailservice {
    private _redismethods = redisService
    async sendemailotp({ email, typeofemail, subject }: { email: string; typeofemail: emailtypeenum; subject: string }) {
        const pervotpexist = await this._redismethods.ttl(this._redismethods.keyForOtp({ email: email, otptype: typeofemail }))

        if (pervotpexist > 0) {
            throw new ConflictException(`there is an otp existing for ${pervotpexist}`)
        }



        const ifblocked = await this._redismethods.ttl(this._redismethods.keyofBlockOtp({ email: email, otptype: typeofemail }))

        if (ifblocked > 0) {
            throw new ConflictException(`you are blocked for ${ifblocked}`)
        }


        const REQNO = await this._redismethods.get(this._redismethods.keyofNOofOtp({ email: email, otptype: typeofemail }))
        
        
        // if (inc_no == 1) {
            //     await this._redismethods.set({
                //         key: this._redismethods.keyofNOofOtp({ email: email, otptype: emailtypeenum.confirmEmail }),
                //         value: 1,

        //         exvalue: 60 * 20
        //     })
        // }
        
        if (Number(REQNO) == 5) {
            await this._redismethods.set({
                key: this._redismethods.keyofBlockOtp({ email: email, otptype: typeofemail }),
                value: 1,
                
                exvalue: 120 * 5
            })
            
            throw new ConflictException("you cannot request for 20min")
        }
        
        const otp = generateOTP()
        
        await sendemail({ to: email, subject, html: `<h1>your otp is ${otp} <h1>` })

        await this._redismethods.set({
            key: this._redismethods.keyForOtp({ email: email, otptype: typeofemail }),
            value: await hashing({ data: String(otp) }),

            exvalue: 120 * 2
        })
        
        const inc_no = await this._redismethods.incr(this._redismethods.keyofNOofOtp({ email: email, otptype: typeofemail }))
    }
}

export default mailservice