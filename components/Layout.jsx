"use client";
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";
import Link from "next/link";

const Layout = ({ children }) => {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            component={Link}
            href="/"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            CMS
          </Typography>

          <Box>
            <Button
              color="inherit"
              component={Link}
              href="/"
              sx={{ textTransform: "none", mr: 1 }}
            >
              Home
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/blog"
              sx={{ textTransform: "none", mr: 1 }}
            >
              Blog
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/about"
              sx={{ textTransform: "none", mr: 1 }}
            >
              About
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/contact"
              sx={{ textTransform: "none" }}
            >
              Contact
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  );
};

export default Layout;
