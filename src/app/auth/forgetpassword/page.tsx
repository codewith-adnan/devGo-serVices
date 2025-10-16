"use client";

import Image from "next/image";
import { useState } from "react";

import { useRouter } from "next/navigation"; 
import { TextField, InputAdornment, Button } from "@mui/material";
import { MailOutline } from "@mui/icons-material";

export default function LoginPage() {
  const router = useRouter(); 
  const [email, setEmail] = useState(''); 

  const handleOtpSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
  };

  return (
    <div className="flex min-h-screen  items-center justify-center bg-gray-100 ">
      <div className=" max-w-md rounded-xl bg-white p-6 shadow-xl md:p-6">

        
        <div className="flex justify-center mb-4 text-[#006769]">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={100} // Changed from 150
            height={100} // Changed from 150
            className="h-[90px] w-[90px] md:h-[100px] md:w-[100px]"
            style={{
              filter: "brightness(0) saturate(100%) invert(27%) sepia(52%) saturate(660%) hue-rotate(138deg) brightness(95%) contrast(95%)"
            }}
          />
        </div>

        <h2 className="text-center text-lg font-bold text-[#006769]  mb-6">
          Enter Your Email for OTP Verification
        </h2>

        <form onSubmit={handleOtpSubmit} className="space-y-6">
          <TextField
            fullWidth
            label="Email Address"
            variant="outlined"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            
            sx={{
              '& .MuiInputBase-input': {
                height: '0.8em', 
                padding: '14px 16px', 
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  
                  <MailOutline sx={{ color: "#006769", fontSize: "18px" }} />
                </InputAdornment>
              ),
            }}
          />
          
          <div className="pt-2"> 
            <Button
              onClick={()=> router.push('/auth/verifyotp')}
              type="submit" 
              fullWidth
              variant="contained"
              sx={{ 
                backgroundColor: "#006769", 
                color: "#fff", 
                padding: "6px", 
                letterSpacing: "2px", 
                fontWeight: "bold",
                '&:hover': {
                  backgroundColor: "#004f52" 
                }
              }}
            >
              Continue
            </Button>
          </div>
        </form>

        <p className="text-center text-sm mt-6 font-semibold">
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