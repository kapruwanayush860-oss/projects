
import VerificationEmailTEmplate from "../../emailTemplates/verificalEmialTemplate";
import ApiResponseType from "@/types/ApiResponse";
import { render } from "@react-email/render";
// import { BrevoClient } from '@getbrevo/brevo';
import * as brevoo from '@getbrevo/brevo';
interface SendVerificationEmailParams {
  username: string;
  otp: string;
  email: string;
}


const apiInstance = new brevo.TransactionalEmailsApi();

apiInstance.setApiKey(
  brevoo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY!
);

export default async function sendVerificationEmail({
  username,
  otp,
  email,
}: SendVerificationEmailParams): Promise<ApiResponseType> {
  try {
    const html = await render(
      VerificationEmailTEmplate({ username, otp })
    );

     await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        email: "kapruwanayush860@gmail.com",
        name: "Acme",
      },
      to: [{ email }],
      subject: "Secrecy Verification Code",
      htmlContent: html,
    });

    return {
      success: true,
      message: "Verification email sent successfully.",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to send verification email.",
    };
  }
}