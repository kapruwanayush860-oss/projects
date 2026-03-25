// import { resend } from "@/lib/resend";
// import VerificationEmailTEmplate from "../../emailTemplates/verificalEmialTemplate";
// import ApiResponseType from "@/types/ApiResponse";
// import { render } from "@react-email/render";
// import { log } from "console";
// interface SendVerificationEmailParams {
//     username: string;
//     otp: string;
//     email: string
// }
// export default async ({ username, otp, email }: SendVerificationEmailParams): Promise<ApiResponseType> => {
//     try {
//         const html = await render(VerificationEmailTEmplate({ username, otp }));
//         const result=await resend.emails.send({
//             from: 'Acme <onboarding@resend.dev>',
//             to: email,
//             subject: 'secrecy Verification Code',
//              html,
//         });
//         console.log(result);
        
//         return { success: true, message: 'Verification email sent successfully.' };
//     } catch (error) {
//         console.log(error);
//         return { success: false, message: 'Failed to send verification email.' };
//     }
// };
import { resend } from "@/lib/resend";
import VerificationEmailTEmplate from "../../emailTemplates/verificalEmialTemplate";
import ApiResponseType from "@/types/ApiResponse";
import { render } from "@react-email/render";
import nodemailer from "nodemailer";
interface SendVerificationEmailParams {
    username: string;
    otp: string;
    email: string
}
const transporter = nodemailer.createTransport({
  service:'Gmail',
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});
// const mailoptions={
//     from:"kapruwanayush67@gmail.com",
//     to:email,
//     subject:'verification for secrecy signup'
// }
// await transporter.sendMail(mailoptions)
export default async ({ username, otp, email }: SendVerificationEmailParams): Promise<ApiResponseType> => {
    try {
        const html = await render(VerificationEmailTEmplate({ username, otp }));
       const result= await transporter.sendMail({
            from: 'kapruwanayush860@gmail.com',
            to: email,
            subject: 'secrecy Verification Code',
             html,
        });
        console.log(result);
        
        return { success: true, message: 'Verification email sent successfully.' };
    } catch (error) {
        console.log(error);
        return { success: false, message: 'Failed to send verification email.' };
    }
};