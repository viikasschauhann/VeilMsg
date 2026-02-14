import UserModel from "@/src/model/User";
import dbConnect from "@/src/lib/dbConnect";
import { sendVerificationEmail } from "@/src/helpers/sendVerficationEmail";
import { ApiResponse } from "@/src/types/ApiResponse";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    await dbConnect();
    try {
      const {email, username, password} =  await request.json();
      
    } catch (error) {
        console.error("Error registering user", error);
        return Response.json(
            {
                success: false,
                message: "Error registering user"
            }, 
            {
                status: 500
            }
        )
    }
}