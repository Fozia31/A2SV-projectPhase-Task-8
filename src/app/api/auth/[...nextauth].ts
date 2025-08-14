import NextAuth from "next-auth";
import GoogleProviders from "next-auth/providers/google";

const auth = NextAuth({
    providers:[
        GoogleProviders({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_SECRET_ID!,
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET,
}),

export {auth as GET , auth as POST};