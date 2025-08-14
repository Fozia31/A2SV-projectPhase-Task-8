'use client';

import React from 'react';
import { useLoginMutation } from "@/api/apiData";
import { loginSchema } from "@/lib/validationSchema";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from 'next/link';

type LoginInputs = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInputs) => {
    try {
      const response = await login(data).unwrap();
      console.log("Login successful:", response);

      if (response?.token) {
        localStorage.setItem("token", response.token);
      }

      router.push("/homePage");
    } catch (error) {
      console.error("Login failed:", error);

      const message = error?.data?.message || "Login failed. Please try again.";
      
      if (message.toLowerCase().includes("no user") || message.toLowerCase().includes("not found")) {
        alert("No account found. Please sign up first.");
        router.push("/"); 
      } else {
        alert(message); 
      }
    }
  };

  return (
    <div className="w-240 h-130 bg-white text-black border-none ml-60 mt-3">
      <h1 className="text-3xl font-bold mt-13 pt-20 mb-5 ml-97 text-center">
        Welcome Back,
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className="ml-105">
        <div className="ml-17">
          <label className="text-[15px] text-gray-700 font-bold mr-2">
            Email Address
          </label>
          <input
            className="mt-2 text-gray-400 text-[11px] pl-4 h-8 w-70 border border-gray-400 rounded-[6px]"
            type="email"
            {...register("email")}
            placeholder="Enter email address"
          />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>

        <div className="mt-3 ml-25">
          <label className="text-[15px] text-gray-700 font-bold mr-2">
            Password
          </label>
          <input
            className="mt-2 text-gray-400 text-[11px] pl-4 h-8 w-70 border border-gray-400 rounded-[6px]"
            type="password"
            {...register("password")}
            placeholder="Enter password"
          />
          {errors.password && <p className="text-red-500">{errors.password.message}</p>}
        </div>

        <button
          className="mt-10 cursor-pointer bg-indigo-900 text-white w-70 h-9 rounded-full ml-17"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Login" }
        </button>

        <p className="ml-17 mt-5 text-[14px]">
          Don&apos;t have an account?{" "}
          <Link href="/">
            <strong className="text-indigo-900">Sign up</strong>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
