import Express from "express";
import authServies from "./auth.servies.js";
import { Successresponse } from "../../common/response/success.response.js";
import * as z from "zod";
import { BadrequestException } from "../../common/exceptions/domain.exceptions.js";
import customerror from "../../common/exceptions/custom.err.js";
import { confirm_email, loginschema, resendotp_for_confirmemail, signupschema } from "./auth.validate.js";
import { validation } from "../../middlewares/validation.middleware.js";
const authrouter = Express.Router();
authrouter.get("/", (req, res) => {
    return Successresponse({ res, statuscode: 200, msg: "done" });
});
authrouter.post("/signup", validation(signupschema), async (req, res) => {
    await authServies.signup(req.body);
    return Successresponse({ res, msg: "check your inbox", statuscode: 200 });
});
authrouter.post("/login", validation(loginschema), async (req, res) => {
    const result = await authServies.login(req.body);
    return Successresponse({ res, msg: "success", statuscode: 200, result: result });
});
authrouter.post("/confirmemail", validation(confirm_email), async (req, res) => {
    await authServies.verifyemail(req.body);
    return Successresponse({ res, msg: "email confirmed", statuscode: 200 });
});
authrouter.post("/resend-confirm-mail-otp", validation(resendotp_for_confirmemail), async (req, res) => {
    await authServies.resendotp_for_confirmemail(req.body.email);
    return Successresponse({ res, msg: "check your inbox", statuscode: 200 });
});
export default authrouter;
