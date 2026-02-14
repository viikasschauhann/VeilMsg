import mongoose, {Schema, Document} from 'mongoose';
import { Fascinate_Inline } from 'next/font/google';

export interface Message extends Document {
    content: string;
    createdAt: Date;

}

const MessageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    isVerified: boolean;
    isAcceptingMessage: boolean;
    messages: Message[];

}

const UserSchema: Schema<User> = new Schema({
   username: {
    type: String,
    required: [true, "Username is required"],
    unique: true,
    trim: true
   },
   email: {
    type: String,
    required: [true, "email is required"],
    unique: true,
    match: [/.+\@.+\..+/, "please use a valid email address"]
   },
   password: {
    type: String,
    required: [true, "password is required"],
    match: [/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gm, "please use a strong password"]
   },
   verifyCode: {
    type: String,
    required: [true, "Verify Code is required"],   
   },
   verifyCodeExpiry: {
    type: Date,
    required: [true, "Verify Code Expiry is required"],   
   }, 
   isVerified: {
    type: Boolean,
    default: false  
   }, 
   isAcceptingMessage: {
    type: Boolean,
   },
   messages: [MessageSchema]
})

const UserModel = (mongoose.models.User as mongoose.Model<User>) || (mongoose.model<User>("User", UserSchema))

export default UserModel;

