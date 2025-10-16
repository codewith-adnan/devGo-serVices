"use client";

import Image from "next/image";
import { useState, useRef, ChangeEvent, KeyboardEvent } from "react";
import { useRouter } from "next/navigation"; 
import { Button } from "@mui/material";

export default function OtpPage() { 
  const router = useRouter(); 
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const userEmail = "sendtomadnan@gmail.com"; 

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return; 

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    if (element.value !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
    const finalOtp = otp.join('');
    if (finalOtp.length === 6) {
      console.log("Submitted OTP:", finalOtp);
      alert(`OTP Submitted: ${finalOtp}`);
      router.push('/auth/resetpassword'); // Navigate after successful submission
    } else {
      alert("Please enter all 6 digits of the OTP.");
    }
  };

  return (
     <div className="flex min-h-screen  items-center justify-center bg-gray-100 ">
      <div className=" max-w-md rounded-xl bg-white p-6 shadow-xl md:p-6">

        
        <div className="flex w-full justify-center mb-6 text-dark-teal">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={100} 
            height={100} 
            className="h-[90px] w-[90px] md:h-[100px] md:w-[100px]" 
            style={{
              filter: "brightness(0) saturate(100%) invert(27%) sepia(52%) saturate(660%) hue-rotate(138deg) brightness(95%) contrast(95%)"
            }}
          />
        </div>

        <div className="text-center">
          <h2 className="text-xl font-bold text-[#006769] md:text-2xl">
            Write OTP Here
          </h2>
          <p className="mt-2 text-m text-gray-600">
            We sent an OTP to your email
          </p>
          <p className="font-semibold text-gray-600">{userEmail}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="my-8 flex justify-center gap-2 md:gap-4">
            {otp.map((data, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
            
                className="h-8 w-6 rounded-lg border-2 border-borderColor text-center text-m font-semibold text-dark-teal focus:border-dark-teal focus:outline-none focus:ring-1 focus:ring-[#006769] "
              />
            ))}
          </div>
          
          <div className="pt-2"> 
            <Button
            
              type="submit" 
              fullWidth
              variant="contained"
              sx={{ 
                backgroundColor: "#006769", 
                color: "#fff", 
                padding: "6px", 
                letterSpacing: "2px", 
                fontWeight: "bold",
                borderRadius: '8px', 
                '&:hover': {
                  backgroundColor: "#004f52" 
                }
              }}
            >
              Continue
            </Button>
          </div>
        </form>

         <p className="text-center text-m mt-6 font-semibold">
          <a 
            onClick={() => router.push('/auth/login')} 

            className="text-[#006769] cursor-pointer text-m font-bold hover:underline"
          >
            &larr; Back to Login
          </a>
        </p>

      </div>
    </div>
  );
}