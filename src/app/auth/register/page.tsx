"use client";

import { useState } from "react";
import Image from "next/image";
import { TextField, Button, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff, Email, Person, Phone, Lock } from "@mui/icons-material";

export default function SignUp() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
    // ... (Validation logic same hai)
    const newErrors: any = {};
    if (!form.fullname.trim()) newErrors.fullname = "Full Name is required";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) newErrors.email = "Invalid email format";
    if (!form.phone) newErrors.phone = "Phone number is required";
    else if (!/^[0-9]{10,15}$/.test(form.phone)) newErrors.phone = "Phone must be 10–15 digits";
    if (!form.password) newErrors.password = "Password is required";
    else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(form.password)) newErrors.password = "Min 8 chars, 1 uppercase, 1 number & 1 special char";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form Submitted:", form);
      alert("Signup Successful!");
    }
  };

  return (
    <div className="flex min-h-screen  items-center justify-center bg-gray-100 ">
      <div className=" max-w-md rounded-xl bg-white p-6 shadow-xl md:p-6">

        
        <div className="flex justify-center mb-4">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={100} height={100}
            className="h-[90px] w-[90px] md:h-[100px] md:w-[100px]"
            style={{
              filter: "brightness(0) saturate(100%) invert(27%) sepia(52%) saturate(660%) hue-rotate(138deg) brightness(95%) contrast(95%)"
            }}
          />
        </div>

        <h2 className="text-center text-xl font-bold md:text-2xl mb-6" style={{ color: "#006769" }}>
          Create Account!
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            fullWidth
            label="Full Name"
            name="fullname"
            value={form.fullname}
            onChange={handleInputChange}
            error={!!errors.fullname}
            helperText={errors.fullname}
            variant="outlined"
            sx={{
    '& .MuiInputBase-input': {
      height: '0.8em', 
      padding: '14px 16px', 
    },
  }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Person sx={{ color: "#006769" ,fontSize: "18px" }} /></InputAdornment>,
            }}
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleInputChange}
            error={!!errors.email}
            helperText={errors.email}
            variant="outlined"
             sx={{
    '& .MuiInputBase-input': {
      height: '0.8em', 
      padding: '14px 16px', 
    },
  }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Email sx={{ color: "#006769", fontSize: "18px" }} /></InputAdornment>,
            }}
          />

          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            type="tel" 
            value={form.phone}
            onChange={handleInputChange}
            error={!!errors.phone}
            helperText={errors.phone}
            variant="outlined"
            sx={{
    '& .MuiInputBase-input': {
      height: '0.8em', 
      padding: '14px 16px', 
    },
  }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Phone sx={{ color: "#006769" ,fontSize: "18px"}} /></InputAdornment>,
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleInputChange}
            error={!!errors.password}
            helperText={errors.password}
            variant="outlined"
            sx={{
    '& .MuiInputBase-input': {
      height: '0.8em', 
      padding: '14px 16px', 
    },
  }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Lock sx={{ color: "#006769",fontSize: "18px"}} /></InputAdornment>,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff sx={{ color: "#006769",fontSize: "18px" }} /> : <Visibility sx={{ color: "#006769" ,fontSize: "18px" }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <div className="pt-4">
            <Button
            className="tracking-widest text-lg"
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#006769",
                padding: "6px",
                '&:hover': { bgcolor: '#004f52' }
              }}
            >
              SIGN UP
            </Button>
          </div>
        </form>

        <p className="mt-2 text-center text-sm">
          Already have an account?{" "}
          <a href="/auth/login" className="font-bold cursor-pointer text-m  hover:underline" style={{ color: "#006769" }}>
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}