'use client'
import React, { useState } from 'react'
import { useSignupMutation } from '@/api/apiData'
import { signupSchema } from '@/lib/validationSchema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type signupInputs = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null); // To store backend errors

  const form = useForm<signupInputs>({
    resolver: zodResolver(signupSchema)
  });

  const [signup] = useSignupMutation();
  const { register, handleSubmit, formState: { errors } } = form;

  const onSubmit = async (data: signupInputs) => {
    setServerError(null); 
    try {
      const response = await signup(data).unwrap();
      console.log("signup successfully", response);


      localStorage.setItem("user_email", data.email);

      router.push("/verifyEmail"); 
    } catch (error) {
      console.error("Signup failed", error);

      if (error?.data?.message) {
        setServerError(error.data.message);
      } else {
        setServerError("Something went wrong. Please try again.");
      }
    }
  }

  return (
    <div className=" w-135 h-150 bg-white text-black border-none ml-115 mt-10 ">
      <h1 className='mt-1 mb-3 text-center font-bold text-2xl'> <strong> Sign Up Today! </strong> </h1>
      <div className=" mt-0 mb-6 ml-32">
        <button
            type="button"
            onClick={() => signIn('google')}
            className="h-10 w-77 flex items-center justify-center gap-2 border rounded-[6px] border-indigo-300 text-indigo-800 font-bold"
            >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="21"
                viewBox="0 0 48 48"
            >
                <path
                fill="#4285F4"
                d="M24 9.5c3.54 0 6.72 1.22 9.22 3.6l6.84-6.84C35.42 2.48 29.96 0 24 0 14.62 0 6.38 5.38 2.56 13.22l7.98 6.19C12.09 13.2 17.62 9.5 24 9.5z"
                />
                <path
                fill="#34A853"
                d="M46.14 24.55c0-1.64-.15-3.2-.43-4.73H24v9.01h12.54c-.54 2.88-2.19 5.33-4.68 6.96l7.15 5.55c4.17-3.85 6.57-9.54 6.57-16.79z"
                />
                <path
                fill="#FBBC05"
                d="M10.54 28.41a14.5 14.5 0 01-.75-4.41c0-1.53.27-3.02.75-4.41l-7.98-6.19A23.92 23.92 0 000 24c0 3.84.92 7.47 2.56 10.6l7.98-6.19z"
                />
                <path
                fill="#EA4335"
                d="M24 48c6.48 0 11.91-2.13 15.88-5.8l-7.15-5.55c-2.02 1.36-4.63 2.18-8.73 2.18-6.38 0-11.91-3.7-14.46-9.12l-7.98 6.19C6.38 42.62 14.62 48 24 48z"
                />
            </svg>
            <span>Sign Up with Google</span>
        </button>
      </div>
      <div className="flex items-center gap-2 my-4 mx-26 ">
        <hr className='flex-grow border-gray-300'/> <p className='text-gray-500'>Or Sign Up with Email</p> <hr className='flex-grow border-gray-300'/>
      </div>

      {serverError && (
        <p className="text-red-500 text-sm text-center mb-2">{serverError}</p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className='ml-32'>
        <div className="mt-3">
          <label className='text-[15px] text-gray-700 font-bold'>Full Name</label> <br/>
          <input className='mt-2 text-gray-500 text-[12px] pl-4 h-8 w-77 border border-gray-400 rounded-[6px]' type="text" {...register("name")} placeholder='Enter your full name'/>
          {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
        </div>

        <div className="mt-2">
          <label className='text-[15px] text-gray-700 font-bold'>Email Address</label> <br/>
          <input className='mt-2 text-gray-500 text-[12px] pl-4 h-8 w-77 border border-gray-400 rounded-[6px]' type="email" {...register("email")} placeholder='Enter email address'/>
          {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
        </div>

        <div className="mt-2">
          <label className='text-[15px] text-gray-700 font-bold'>Password</label> <br/>
          <input className='mt-2 text-gray-500 text-[12px] pl-4 h-8 w-77 border border-gray-400 rounded-[6px]' type="password" {...register("password")} placeholder='Enter password'/>
          {errors.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}
        </div>

        <div className="mt-2">
          <label className='text-[15px] text-gray-700 font-bold'>Confirm Password</label> <br/>
          <input className='mt-2 text-gray-500 text-[12px] pl-4 h-8 w-77 border border-gray-400 rounded-[6px]' type="password" {...register("confirmPassword")} placeholder='Enter password' />
          {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword.message}</p>}
        </div>

        <input type="hidden" {...register("role")} value="user" />

        <button className="mt-6 cursor-pointer bg-indigo-900 text-white w-77 h-9  rounded-full ml-0" type='submit'>Continue</button>
      </form>

      <p className="ml-31 mt-5 text-gray-500 text-[13px]">
        Already have an account? 
        <Link href="/login"><strong className="text-indigo-900 font-bold"> Login </strong></Link>
      </p>
      <p className='mt-4 text-[11px] ml-31 w-90 text-gray-400'>
        By clicking continue, you acknowledge that you have read and accepted our <strong className='text-indigo-500'>Terms of service</strong> and <strong className='text-indigo-500'>Privacy Policy.</strong>
      </p>
    </div>
  )
}

export default SignupForm;
