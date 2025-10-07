"use client";
import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import Link from "next/link";
// import LightModeIcon from "@mui/icons-material/LightMode";

function Nav() {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: { xs: 1, sm: 3, md: 3 },
                px: { xs: 1, sm: 0 },
            }}
        >
            <Link href="/" style={{ textDecoration: "none" }}>
                <Typography
                    variant="h6"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "bold",
                        color: "text.primary",
                        fontSize: { xs: "1.25rem", sm: "1.4rem" },
                    }}
                >
                    <Box
                        component="span"
                        sx={{
                            backgroundColor: "black",
                            color: "white",
                            px: 1.2,
                            py: 0.3,
                            borderRadius: "6px",
                            mr: 0.8,
                            fontWeight: "bold",
                            fontSize: { xs: "1rem", sm: "1.1rem" },
                        }}
                    >
                        W
                    </Box>
                    wallet
                </Typography>
            </Link>

            {/*<IconButton*/}
            {/*    sx={{*/}
            {/*        height: 38,*/}
            {/*        width: 38,*/}
            {/*        borderRadius: "8px",*/}
            {/*        color: "white",*/}
            {/*        backgroundColor: "black",*/}
            {/*        "&:hover": {*/}
            {/*            backgroundColor: "#222",*/}
            {/*        },*/}
            {/*        transition: "background-color 0.2s ease",*/}
            {/*    }}*/}
            {/*    aria-label="Light Mode Icon"*/}
            {/*>*/}
            {/*    <LightModeIcon fontSize="small" />*/}
            {/*</IconButton>*/}
        </Box>
    );
}

export default Nav;
