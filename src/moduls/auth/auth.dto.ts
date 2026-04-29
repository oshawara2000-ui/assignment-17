import * as z from "zod";
import type { confirm_email, loginschema, resendotp_for_confirmemail, set_new_password_schema, signupschema, verify_forget_password_otp_schema } from "./auth.validate.js";


export type logindto=z.infer<typeof loginschema.body>
// export interface logindto {
//     email: string;
//     password: string
// }


export type signupdto=z.infer<typeof signupschema.body>
export type confirm_email_dto=z.infer<typeof confirm_email.body>
export type verify_forget_password_dto=z.infer<typeof verify_forget_password_otp_schema.body>
export type set_new_password_dto=z.infer<typeof set_new_password_schema.body>
export type resendotp_for_confirmemail_dto=z.infer<typeof resendotp_for_confirmemail.body>

/* dto not validation its the data coming and its type
 and the validation done by library like (zod)
  so its many data
  so zod implement the dto by method infer 
*/