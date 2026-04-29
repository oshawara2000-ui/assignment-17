import type { Response } from "express";


export function Successresponse<t>({ res, statuscode, msg="done",result }: { res: Response; statuscode?: number; msg?: string ;result?:t}) {
    return res.status(statuscode as number).json({ msg,result })
}
/* <t>  its generic haga lesa hatigy f ana msh 3arf eltype bta3ha awl ma a3wzha ha2olo eltype*/