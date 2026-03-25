
import VerificationEmailTEmplate from "../../emailTemplates/verificalEmialTemplate";
import ApiResponseType from "@/types/ApiResponse";
import { render } from "@react-email/render";
import { BrevoClient } from '@getbrevo/brevo';
interface SendVerificationEmailParams {
  username: string;
  otp: string;
  email: string;
}

// setup Brevo client
import { BrevoClient } from '@getbrevo/brevo';

const brevo = new BrevoClient({
  apiKey: process.env.RESEND_API_KEY,
});

export default async function sendVerificationEmail({
  username,
  otp,
  email,
}: SendVerificationEmailParams): Promise<ApiResponseType> {
  try {
    const html = await render(
      VerificationEmailTEmplate({ username, otp })
    );

    await apiInstance.sendTransacEmail({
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