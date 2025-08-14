import NextAuth from "next-auth";
import GoogleProviders from "next-auth/providers/google";

const handler = NextAuth({
    providers:[
        GoogleProviders({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_SECRET_SECRET!,
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET,
});

export {handler as GET , handler as POST};