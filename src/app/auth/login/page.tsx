"use client";

import { useState } from "react";
import Image from "next/image";
// import { useRouter } from "next/navigation";
import { TextField, IconButton, InputAdornment, Button } from "@mui/material";
import { Visibility, VisibilityOff, MailOutline, Lock } from "@mui/icons-material";
import GoogleIcon from "@mui/icons-material/Google";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
//   const router=useRouter();

  const handleLoginSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Form submit ho gaya!");
  };

  return (
    <div className="flex min-h-screen  items-center justify-center bg-gray-100 ">
      <div className=" max-w-md rounded-xl bg-white p-6 shadow-xl md:p-6">

        <div className="flex justify-center mb-4 text-[#006769]">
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

        <h2 className="text-center text-xl font-bold text-[#006769] md:text-2xl mb-6">
          Sign In To Your Account!
        </h2>

        <form onSubmit={handleLoginSubmit} className="space-y-6">
          <TextField
            fullWidth
            label="Email Address"
            variant="outlined"
            type="email"
            sx={{
    '& .MuiInputBase-input': {
      height: '0.8em', 
      padding: '14px 16px', 
    },
  }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutline className="text-[#006769] " sx={{ fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />

          <TextField
  fullWidth
  label="Password"
  variant="outlined"
  type={showPassword ? "text" : "password"}
  sx={{
    '& .MuiInputBase-input': {
      height: '0.8em', 
      padding: '14px 16px', 
    },
  }}
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
<Lock className="text-[#006769]" sx={{ fontSize: 18 }} /> 
      </InputAdornment>
    ),
    endAdornment: (
      <InputAdornment position="end">
        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
          {showPassword ? <VisibilityOff className="text-[#006769]"sx={{ fontSize: 18 }} /> : <Visibility className="text-[#006769]" sx={{ fontSize: 18 }}/>}
        </IconButton>
      </InputAdornment>
    ),
  }}
/>

          <a
          href="/auth/forgetpassword"
          className="text-right font-bold text-[#006769] text-sm cursor-pointer mt-4 hover:underline">
            Forgot Password?
          </a>
          
          <div className="flex flex-col gap-4 pt-2">
            <Button
              type="submit"
              fullWidth
              variant="contained"
              className="text-3x1 font-bold tracking-widest mt-[-10px]"
              sx={{
                backgroundColor: "#006769",
                color: "#fff",
                padding: "6px",
                letterSpacing: "3px",
                '&:hover': {
                  backgroundColor: "#004f52"
                }
                
              }}
            >
              Login
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<GoogleIcon />}
              sx={{
                borderColor: "#006769",
                color: "#006769",
                padding: "6px",
                '&:hover': {
                  backgroundColor: 'rgba(0, 103, 105, 0.04)',
                  borderColor: '#004f52'
                }
              }}
            >
              Sign in with Google
            </Button>
          </div>
        </form>

        <p className="text-center text-sm mt-2">
          Don’t have an account?{" "}
          <a href="/auth/register" className="font-bold text-[#006769] text-m cursor-pointer hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}