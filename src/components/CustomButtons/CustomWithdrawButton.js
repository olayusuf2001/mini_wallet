import React from "react";
import { Button, Typography } from "@mui/material";

function CustomWithdrawButton({ handleClickOpen }) {
    return (
        <Button
            variant="outlined"
            color="error"
            size="large"
            fullWidth
            sx={{
                flex: "1 1 50%",
                height: { xs: "48px", sm: "55px" },
                fontWeight: 600,
                textTransform: "none",
                borderWidth: 2,
                borderColor: "primary.main",
                "&:hover": {
                    borderWidth: 2,
                    backgroundColor: "red",
                    color: "white",
                },
            }}
            onClick={() => handleClickOpen("withdraw")}
        >
            <Typography
                variant="body1"
                sx={{
                    fontSize: { xs: "0.95rem", sm: "1rem" },
                    fontWeight: "600",
                }}
            >
                Withdraw
            </Typography>
        </Button>
    );
}

export default CustomWithdrawButton;
