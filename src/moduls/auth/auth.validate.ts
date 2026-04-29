import z from "zod";
import { GenderEnum } from "../../common/enums/user.enums.js";
import { commonvilidationfields } from "../../middlewares/validation.middleware.js";


export const loginschema = {
    body: z.object({
        email: commonvilidationfields.email,
        password: commonvilidationfields.password,
    })
}


export const signupschema = {
    body: loginschema.body.extend({
        username: commonvilidationfields.username,
        phone: commonvilidationfields.phone.optional(),
        age: commonvilidationfields.age.optional(),
        gender: commonvilidationfields.gender.optional(),
        confirmpassword: z.string()
        
    }).refine((data) => data.password === data.confirmpassword, {
        message: "Passwords do not match"
    })
}

export const confirm_email = {
    body: z.object({
        email: commonvilidationfields.email,
        otp:commonvilidationfields.otp,
    })
}
export const resendotp_for_confirmemail = {
    body: z.object({
        email: commonvilidationfields.email,

    })
}
export const resendotp_for_forgetpassword_schema = {
    body: z.object({
        email: commonvilidationfields.email,

    })
}
export const send_forget_password_otp_schema = {
    body: z.object({
        email: commonvilidationfields.email,

    })
}
export const verify_forget_password_otp_schema = {
    body: z.object({
        email: commonvilidationfields.email,
        otp:commonvilidationfields.otp
        
    })
}
export const set_new_password_schema = {
    body: z.object({
        email: commonvilidationfields.email,
        otp:commonvilidationfields.otp,
        password:commonvilidationfields.password

    })
}