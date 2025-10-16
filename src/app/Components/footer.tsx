"use client";

import React from "react";
import { Box, Typography, Link as MuiLink } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1976d2",
        color: "white",
        textAlign: "center",
        padding: "20px 0",
        mt: "auto",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
        Code With Adnan
      </Typography>

      <Typography variant="body2" sx={{ mt: 1 }}>
        © {new Date().getFullYear()} Code With Adnan. All Rights Reserved.
      </Typography>

      
    </Box>
  );
}
