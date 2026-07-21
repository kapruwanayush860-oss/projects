import { NextResponse } from "next/server";
import { User } from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/dbConnect";
export async function GET() {
    try {
        await connectToDatabase();
        const session = await getServerSession(authOptions);
        const user = session?.user;
        if (!session || !session.user) {
            return NextResponse.json({ message: "Unauthorized", success: false }, { status: 401 })
        }
        const userid = new mongoose.Types.ObjectId(user._id);
        const userExist = await User.findById(userid);
        if (!userExist) {
            return NextResponse.json({ message: "User not found", success: false }, { status: 404 })
        }
        if (!userExist.messages?.length) {
            return NextResponse.json({ messages: [], success: true, message: 'messages fetched successfully' }, { status: 200 })
        }
        const messages = [...userExist.messages].sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return NextResponse.json({ messages, success: true, message: 'messages fetched successfully' }, { status: 200 })
    } catch {
        return NextResponse.json({ message: "Error connecting to database", success: false },
            { status: 500 }
        )
    }
}