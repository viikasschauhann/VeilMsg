import { resend } from "@/src/lib/resend";
import { ApiResponse } from "../types/ApiResponse";
import VerificationEmail from "@/emails/VerificationEmail";


export async function sendVerificationEmail(
    username: string,
    email: string,
    verifyCode: string
): Promise<ApiResponse> {
    try {
      await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'VeilMsg | Verification Code',
      react: VerificationEmail({ username, otp: verifyCode }),  
      });
      return {
        success: true,
        message: "Verification Email send successfully"
      }
    } catch (emailError) {
        console.error("Error sending verification email:", emailError);
        return {
            success: false,
            message: "Failed to send verification email"
        }
        
    }
}