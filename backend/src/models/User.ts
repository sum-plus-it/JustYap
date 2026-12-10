//Tree shaking is a technique in JavaScript that removes unused code from your final bundle, improving performance and reducing file size.
//type keyword kya karta hai: Yeh TypeScript ko batata hai ki Document sirf type-checking ke liye hai. JavaScript mein compile hote waqt yeh poori tarah gayab (erase) ho jaata hai aur runtime par nahi jaata.

import mongoose,{ Schema, type Document } from "mongoose";

export interface IUser extends Document {
    clerkId:string;
    name:string;
    email:string;
    avatar?: string;
    createdAt: Date;
    updatedAt: Date;

}

const UserSchema = new Schema<IUser>(
    {
        clerkId:{
            type: String,
            required: true,
            unique: true,
        },
        name:{
            type:String,
            required:true,
            trim:true,
        },
        email:{
            type: String,
            required: true,
            unique:true,
            lowercase: true,
            trim: true,
        },
        avatar:{
            type: String,
            default:"",

        }
    },
    {
        timestamps:true,
    }
)

export const User = mongoose.model("User", UserSchema);