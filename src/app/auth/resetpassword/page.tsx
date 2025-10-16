"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation"; 
import { TextField, Button, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff, Lock } from "@mui/icons-material";

export default function ResetPasswordPage() {
  const router = useRouter(); 
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    const newErrors: any = {};

    // Password complexity check
    if (!password) {
      newErrors.password = "Password is required";
    } else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)) {
      newErrors.password = "Min 8 chars, 1 uppercase, 1 number & 1 special char";
    }

    // Confirm password check
    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
    if (validateForm()) {
      console.log("Password Reset Successful. New Password:", password);
      alert("Password has been reset successfully!");
      // Yahan API call karke password update hoga
      router.push('/auth/login'); // Success ke baad login page par bhej do
    }
  };

  return (
    
      <div className="flex min-h-screen  items-center justify-center bg-gray-100 ">
      <div className=" max-w-md rounded-xl bg-white p-6 shadow-xl md:p-6">

        
        <div className="flex justify-center mb-6 text-[#006769]">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={100} // Changed from 150
            height={100} // Changed from 150
            className="h-[90px] w-[90px] md:h-[100px] md:w-[100px]" // Changed class
            style={{
              filter: "brightness(0) saturate(100%) invert(27%) sepia(52%) saturate(660%) hue-rotate(138deg) brightness(95%) contrast(95%)"
            }}
          />
        </div>

        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-[#006769] md:text-2xl">
            Reset Password
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Please create a new password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <TextField
            fullWidth
            label="Password"
            variant="outlined"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
            // Added sx for height and padding
            sx={{
              '& .MuiInputBase-input': {
                height: '0.8em', 
                padding: '14px 16px', 
              },
            }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Lock sx={{ color: "#006769", fontSize: "18px" }} /></InputAdornment>,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff sx={{ color: "#006769", fontSize: "18px" }} /> : <Visibility sx={{ color: "#006769", fontSize: "18px" }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Confirm Password"
            variant="outlined"
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
            // Added sx for height and padding
            sx={{
              '& .MuiInputBase-input': {
                height: '0.8em', 
                padding: '14px 16px', 
              },
            }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Lock sx={{ color: "#006769", fontSize: "18px" }} /></InputAdornment>,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                    {showConfirmPassword ? <VisibilityOff sx={{ color: "#006769", fontSize: "18px" }} /> : <Visibility sx={{ color: "#006769", fontSize: "18px" }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          
          <div className="pt-2"> 
            <Button
              // Removed onClick from here
              type="submit" 
              fullWidth
              variant="contained"
              sx={{ 
                backgroundColor: "#006769", 
                color: "#fff", 
                padding: "6px", // Changed from "12px"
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