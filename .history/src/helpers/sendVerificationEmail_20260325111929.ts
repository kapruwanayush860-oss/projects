import { TransactionalEmailsApi, SendSmtpEmail } from '@getbrevo/brevo';
import { render } from "@react-email/render";
import VerificationEmailTEmplate from '../../emailTemplates/verificalEmialTemplate';
const apiInstance = new TransactionalEmailsApi();
apiInstance.setApiKey('api-key', process.env.BREVO_API_KEY!);

export default async function sendVerificationEmail({
  username,
  otp,
  email,
}) :({
    username:String,
    
}){
  try {
    const html = await render(
      VerificationEmailTemplate({ username, otp })
    );

    const sendSmtpEmail = new SendSmtpEmail();

    sendSmtpEmail.subject = "Secrecy Verification Code";
    sendSmtpEmail.htmlContent = html;
    sendSmtpEmail.sender = {
      name: "Acme",
      email: "your_verified_email@gmail.com",
    };
    sendSmtpEmail.to = [{ email }];

    await apiInstance.sendTransacEmail(sendSmtpEmail);

    return {
      success: true,
      message: "Verification email sent successfully.",
    };
  } catch (error: any) {
    console.error("Brevo Error:", error?.response?.body || error.message);
    return {
      success: false,
      message: "Failed to send verification email.",
    };
  }
}