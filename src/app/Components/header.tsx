"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const menuItems = [
  { text: "Home", href: "/" },
  { text: "Services", href: "/pages/services" },
  { text: "About", href: "/pages/about" },
  { text: "Contact", href: "/pages/contact" },
  { text: "Blogs", href: "/pages/blogs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);

  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "var(--secColor)", 
          fontFamily: "Poppins-SemiBold",
          fontSize: "18px",
          height: "75px",
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontFamily: "Poppins",
              color: "var(--dark-teal)",
              fontWeight:"700",
              fontSize: "22px",
            }}
          >
            Code With Adnan
          </Typography>

          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            {menuItems.map((item) => (
              <Link key={item.text} href={item.href} passHref legacyBehavior>
                <Button
                  sx={{
                    color: "var(--dark-teal)",
                    fontFamily: "Poppins",
                    "&:hover": {
                      backgroundColor: "var(--secColor)", 
                      fontWeight:"500",
                    },
                  }}
                >
                  {item.text}
                </Button>
              </Link>
            ))}
          </Box>

          <IconButton
            color="inherit"
            edge="start"
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={toggleDrawer}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={open} onClose={toggleDrawer}>
        <List sx={{ width: 250 }}>
          {menuItems.map((item) => (
            <Link key={item.text} href={item.href} passHref legacyBehavior>
              <ListItemButton onClick={toggleDrawer}>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontFamily: "Poppins-Regular",
                    color: "var(--textColor)",
                  }}
                />
              </ListItemButton>
            </Link>
          ))}
        </List>
      </Drawer>
    </>
  );
}
