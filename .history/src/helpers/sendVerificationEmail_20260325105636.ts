import Brevo from "@getbrevo/brevo";
import VerificationEmailTEmplate from "../../emailTemplates/verificalEmialTemplate";
import ApiResponseType from "@/types/ApiResponse";
import { render } from "@react-email/render";

interface SendVerificationEmailParams {
  username: string;
  otp: string;
  email: string;
}

// setup Brevo client
const apiInstance = new Brevo.TransactionalEmailsApi();
apiInstance.setApiKey(
  Brevo.TransactionalEmailsApiApiKeys.apiKey,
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

    await apiInstance.sendTransacEmail({
      sender: {
        email: "your_verified_email@yourdomain.com",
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