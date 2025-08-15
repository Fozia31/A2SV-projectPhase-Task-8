import { z } from "zod"


export const signupSchema = z.object ({
    name: z.string().min(2 , 'Name is too short'),
    email: z.string().email('Invalid email'),
    password: z.string().min(6 , 'password must be at least 6 characters'),
    confirmPassword: z.string().min(6 , 'password must be at least 6 characters'),
    role: z.string().default("user")
})
    .refine((data) => data.password === data.confirmPassword , {
        message: "Password do not match",
        path: ["confirmPassword"],
    });



export const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(6 , "password must be at least 6 characters")
});

export const verifySchema = z.object({
    otp:z.string().length(4 , "code must be 4 digit")
})