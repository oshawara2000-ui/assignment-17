import { sendemail } from "../../common/email/email.config.js";
import mailservice from "../../common/email/email.service.js";
import { emailtypeenum } from "../../common/enums/email.enum.js";
import customerror from "../../common/exceptions/custom.err.js";
import { BadrequestException, ConflictException, NotfoundException } from "../../common/exceptions/domain.exceptions.js";
import { generateOTP } from "../../common/OTP/otp.servies.js";
import { decryption, encryption } from "../../common/security/encrypt.js";
import { comparing, hashing } from "../../common/security/hash.js";
import tokenService from "../../common/security/token.service.js";
import redisService from "../../DB/redis/redis.service.js";
import userRepo from "../../DB/repo/user.repo.js";
class authsevice {
    _tokenservice = tokenService;
    _usermodel = userRepo;
    _mailservice = new mailservice;
    _redismethods = redisService;
    constructor() { }
    async signup(bodydata) {
        const { email } = bodydata;
        const checkemail = await this._usermodel.findone({ filter: { email: email } });
        if (checkemail) {
            throw new ConflictException("user already exist");
        }
        const hashedpasswor = await hashing({ data: bodydata.password });
        bodydata.password = hashedpasswor;
        if (bodydata.phone) {
            bodydata.phone = encryption({ value: bodydata.phone });
        }
        const [user] = await this._usermodel.create({ data: [bodydata] });
        const otp = generateOTP();
        await sendemail({ to: bodydata.email, subject: emailtypeenum.confirmEmail, html: `<h1>your otp is ${otp} <h1>` });
        await this._redismethods.set({
            key: this._redismethods.keyForOtp({ email: bodydata.email, otptype: emailtypeenum.confirmEmail }),
            value: await hashing({ data: otp }),
            exvalue: 120 * 3
        });
        const noofotp = await this._redismethods.set({
            key: this._redismethods.keyofNOofOtp({ email: bodydata.email, otptype: emailtypeenum.confirmEmail }),
            value: 1,
            exvalue: 60 * 20
        });
        return user;
    }
    async login(bodydata) {
        const { email, password } = bodydata;
        const user = await this._usermodel.findone({ filter: { email: email } });
        if (!user) {
            throw new ConflictException("email not exist");
        }
        if (!user.confirmEmail) {
            throw new ConflictException("you need to confirm your email first");
        }
        const checkonpassword = await comparing({ userpassword: password, hashedpassword: user.password });
        if (!checkonpassword) {
            throw new NotfoundException("invalid data");
        }
        const decryptphone = decryption({ data: user.phone });
        user.phone = decryptphone;
        const result = this._tokenservice.generateaccessandrefreshtokens(user);
        return result;
    }
    async verifyemail(bodydata) {
        const { email, otp } = bodydata;
        const user = await this._usermodel.findone({ filter: { email, confirmEmail: false } });
        if (!user) {
            throw new Error("User not found or email verified");
        }
        const isexistotp = await this._redismethods.get(this._redismethods.keyForOtp({ email: bodydata.email, otptype: emailtypeenum.confirmEmail }));
        if (!isexistotp) {
            throw new ConflictException("otp not exist");
        }
        const matchotp = await comparing({ userpassword: otp, hashedpassword: isexistotp });
        if (!matchotp) {
            throw new ConflictException("invalid otp");
        }
        user.confirmEmail = true;
        await user.save();
    }
    async resendotp_for_confirmemail(email) {
        await this._mailservice.sendemailotp({ email: email, typeofemail: emailtypeenum.confirmEmail, subject: "conirm email 222" });
    }
    async resendotp_for_forgetpassword(email) {
        await this._mailservice.sendemailotp({ email: email, typeofemail: emailtypeenum.forgetpassword, subject: "conirm forget password otp 222" });
    }
    async send_forget_password_otp(email) {
        const user = await this._usermodel.findone({ filter: { email } });
        if (!user) {
            return;
        }
        if (!user.confirmEmail) {
            throw new ConflictException("please confirm your email first");
        }
        await this._mailservice.sendemailotp({ email: email, typeofemail: emailtypeenum.forgetpassword, subject: "forget password otp" });
    }
    async verify_forget_password_otp(databody) {
        const { email, otp } = databody;
        console.log(this._redismethods.keyForOtp({ email: email, otptype: emailtypeenum.forgetpassword }));
        const storedotp = await this._redismethods.get(this._redismethods.keyForOtp({ email: email, otptype: emailtypeenum.forgetpassword }));
        console.log(storedotp);
        if (!storedotp) {
            throw new ConflictException("otp not exist");
        }
        const matchotp = await comparing({ userpassword: otp, hashedpassword: storedotp });
        if (!matchotp) {
            throw new ConflictException("invalid otp");
        }
    }
    async set_new_password(databody) {
        const { email, otp, password } = databody;
        await this.verify_forget_password_otp({ email, otp });
        await this._usermodel.updateone({ filter: { email }, update: { password: await hashing({ data: password }) } });
    }
}
export default new authsevice();
