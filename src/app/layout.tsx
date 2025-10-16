import "./styles/globals.css";
import { ThemeProvider } from "@mui/material/styles";
import mytheme from "./styles/mytheme"; 
// import Header from "./Components/header";


export const metadata = {
  title: "devGo courier service",
  description: "courier delivery service",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <ThemeProvider theme={mytheme}>
          {/* <Header /> */}
          <main style={{ flex: 1 }}>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
