import { User as UserModel } from "@/models/User";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/dbConnect";
import { NextAuthOptions } from "next-auth";


export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        // username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
        identifier: { label: "Email or username", type: "text", placeholder: "jsmith@example.com or jsmith" },
      },
      async authorize(credentials) {
        try {
          await connectToDatabase();

          const identifier = credentials?.identifier;
          const password = credentials?.password;

          if (!identifier || !password) return null;

          const user = await UserModel.findOne({
            $or: [{ username: identifier }, { email: identifier }],
          });

          if (!user) {
            throw new Error(" user do not exist for given credentials")
          };

          const isPasswordCorrect = await bcrypt.compare(password, user.password);
          if (!isPasswordCorrect) {
            throw new Error("incorrect password")
          };

          if (!user.isVerified) {
            throw new Error("Please verify your account before signing in");
          }

          const userId = String(user._id);

          return {
            _id: userId,
            id: userId,
            email: user.email,
            username: user.username,
            isVerified: user.isVerified,
            isAcceptingMessages: user.isAcceptingMessage,
          };
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Authentication failed";
          throw new Error(message)
        }
      },
    }),
  ],
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id?.toString(); // Convert ObjectId to string
        token.isVerified = user.isVerified;
        token.isAcceptingMessages = user.isAcceptingMessages;
        token.username = user.username;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user._id = token._id;
        session.user.isVerified = token.isVerified;
        session.user.isAcceptingMessages = token.isAcceptingMessages;
        session.user.username = token.username;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt"
  },
  secret: process.env.NEXTAUTH_SECRET,
};
