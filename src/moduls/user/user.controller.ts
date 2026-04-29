import Express from "express";
import { Successresponse } from "../../common/response/success.response.js";
import { authentication } from "../../middlewares/authentication.middleware.js";
import userServies from "./user.servies.js";
import { validation } from "../../middlewares/validation.middleware.js";
import { logout_schema } from "./user.validate.js";


const userrouter = Express.Router()





userrouter.get("/",authentication(), (req, res) => {
    return Successresponse({ res, statuscode: 200, msg: "done" })
})




userrouter.post("/logout",authentication(),validation(logout_schema),async (req,res)=>{
    const result=await userServies.logout(req.user._id,req.tokenpayload,req.body.logoutoptions)
    return Successresponse<any>({ res: res, result: result ,statuscode:200,msg:"logout success"})
})









export default userrouter