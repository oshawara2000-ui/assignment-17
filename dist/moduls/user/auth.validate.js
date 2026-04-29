import z from "zod";
import { GenderEnum } from "../../common/enums/user.enums.js";
import { commonvilidationfields } from "../../middlewares/validation.middleware.js";
export const loginschema = {
    body: z.object({
        email: commonvilidationfields.email,
        password: commonvilidationfields.password,
    })
};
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
};
export const confirm_email = {
    body: z.object({
        email: commonvilidationfields.email,
        otp: commonvilidationfields.otp,
    })
};
export const resendotp_for_confirmemail = {
    body: z.object({
        email: commonvilidationfields.email,
    })
};
