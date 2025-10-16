"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#006769",
    },
    background: {
      default: "#F5F5F5",
    },
    text: {
      primary: "#333333",
    },
  },
  typography: {
    fontFamily: "Poppins-Regular, sans-serif",
    h1: { fontFamily: "Poppins-SemiBold" },
    button: { fontFamily: "Poppins-SemiBold" },
  },
});

export default theme;
