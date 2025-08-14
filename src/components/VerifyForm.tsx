'use client';
import React, { useEffect, useState, useRef } from 'react';
import { useVerifyEmailMutation } from "@/api/apiData";
import { verifySchema } from "@/lib/validationSchema";
import { useRouter } from 'next/navigation';

const VerifyForm = () => {
  const router = useRouter();
  const email = typeof window !== "undefined" ? localStorage.getItem("user_email") : '';
  const [verifyEmail, { isLoading }] = useVerifyEmailMutation();
  const [code, setCode] = useState(["", "", "", ""]);
  const [counter, setCounter] = useState(30);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (counter > 0) {
      const timer = setTimeout(() => setCounter(counter - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [counter]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 3) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const onsubmit = async () => {
    if (!email) {
      alert("No email found, please signup again.");
      return;
    }

    const otp = code.join('');
    if (otp.length < 4) {
      alert("Please enter all 4 digits");
      return;
    }

    try {
      await verifySchema.parseAsync({ otp }); // validate
      await verifyEmail({ email, OTP: otp }).unwrap();
      router.push("/homePage");
    } catch (e) {
      console.log(e);
      alert("Verification failed. Please try again.");
    }
  };

  const resendCode = () => {
    if (counter === 0) {
      setCounter(30);
    }
  };

  return (
    <div className='w-110 h-130 bg-white/100 text-black border-none ml-120 mt-23 pt-5'>
      <h1 className='text-black text-center mt-15 font-bold text-2xl'><strong>Verify Email</strong></h1>
      <p className='text-[13px] text-gray-400 mt-5 ml-15 mr-20 w-80'>
        We&apos;ve sent a verification code to the email address you provided. 
        To complete the verification process, please enter the code here
      </p>

      <div className='flex direction-row gap-3 ml-19 mt-15 mr-20'>
        {code.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => (inputsRef.current[idx] = el)}
            className="bg-black-300 border border-indigo-300 text-center rounded-[5px] p-0 m-0 mr-4 w-11"
            placeholder='0'
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
          />
        ))}
      </div>

      <p className='mt-4 ml-25 text-[11px] text-gray-400'>
        You can request to <button className='cursor-pointer text-indigo-900' type='button' disabled={counter > 0} onClick={resendCode}>Resend code</button> in
        <br />
        <span className="ml-30 text-[13px] text-indigo-900">0:{counter}</span>
      </p>

      <button
        onClick={onsubmit}
        className='mt-9 cursor-pointer bg-indigo-900 text-white w-60 h-9 rounded-full ml-23'
        type='button'
        disabled={isLoading}
      >
        {isLoading ? "Verifying..." : "Continue"}
      </button>
    </div>
  );
};

export default VerifyForm;


