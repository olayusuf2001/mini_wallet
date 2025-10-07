import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/components/QueryProvider";
import ThemeRegistry from "@/components/ThemeRegistry"; // ✅ Removed space in the path
import { Box } from "@mui/material";
import Nav from "@/components/Nav";
import React from "react";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Wallet App",
    description: "Wallet App",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        <Box sx={{ minHeight: "100vh", bgcolor: "#000", py: 12, minWidth: "100%" }}>
            <Box
                sx={{
                    width: { xs: "95%", sm: "90%", md: "500px" },
                    mx: "auto",
                    backgroundColor: "white",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    color: "text.primary",
                    borderRadius: 2,
                    boxShadow: 3,
                    p: 2,
                }}
            >
                {/* Nav stays visible on all pages */}
                <Nav />

                {/*  Providers wrapping all routes */}
                <QueryProvider>
                    <ThemeRegistry>{children}</ThemeRegistry>
                </QueryProvider>
            </Box>
        </Box>
        </body>
        </html>
    );
}
