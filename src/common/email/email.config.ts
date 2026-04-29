import { createTransport } from "nodemailer";
import { MAIL_PASS, MAIL_USER } from "../../config/config.service.js";



const transporter = createTransport({
    service: "gmail",

    auth: {
        user: MAIL_USER,
        pass: MAIL_PASS,
    },
});

export async function sendemail({ to, subject, text, html }:
    { to:string|string[]; subject:string; text?:string, html?:string }) {
    await transporter.sendMail({
        from: `saraha app <${MAIL_USER}>`,
        to,
        subject,
        text,
        html,
    });
}

