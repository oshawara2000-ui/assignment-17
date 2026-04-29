import type { NextFunction, Request, Response } from "express";

import { BadrequestException } from "../common/exceptions/domain.exceptions.js";
import { regex, z, type ZodType } from "zod";
import { GenderEnum } from "../common/enums/user.enums.js";

type reqkeys = keyof Request

export function validation(validationschema: Partial<Record<reqkeys, ZodType>>) {//record take type of key and type of values
    return (req: Request, res: Response, next: NextFunction) => {
        type ValidationError = {
            field: string;
            message: string;
        };
        const validateerrors: ValidationError[] = []
        for (const keys of Object.keys(validationschema) as reqkeys[]) {//return keys

            const validateresult = validationschema[keys]!.safeParse(req[keys])//return sucess key and error key 


            if (!validateresult.success) {
                validateerrors.push(
                    ...validateresult.error.issues.map((err) => ({
                        field: err.path.join("."),
                        message: err.message
                    }))
                );
            }
        }
        if (validateerrors.length > 0) {
            throw new BadrequestException("validation error", { validateerrors })
        }
        next()
    }
}/*validation middleware :
its function return middleware 
check on schema validtion (zod) and map on keys by forof loop
and push errors in array if exist */


export const commonvilidationfields={
            username: z.string().min(5,{error:"too small"}).max(50,{error:"too large"}),
            email: z.string().email(),
            password: z.string().regex(new RegExp(/(?=.*\w)(?=.*\W).{8,16}/m)),
            age:z.number().positive(),
            gender:z.enum(GenderEnum),
            phone:z.string().regex(new RegExp(/^(\+201|00201|01)[1,2,0,5][0-9]{8}$/m)),
            otp:z.string().regex(new RegExp(/\d{6}/) )
}