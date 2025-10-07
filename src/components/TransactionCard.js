import React from "react";
import {
    Card,
    CardContent,
    Typography,
    Box,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import {
    CreditCard,
    CheckCircle,
    AttachMoney,
    AccountBalance,
    AccessTime,
} from "@mui/icons-material";

const Transaction = ({ transaction }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    if (!transaction) return null;

    return (
        <Card
            sx={{
                borderLeft: `6px solid ${
                    transaction.type === "Credit" ? "#4caf50" : "#f44336"
                }`,
                boxShadow: 3,
                borderRadius: 2,
                transition: "transform 0.2s ease",
                "&:hover": { transform: "translateY(-5px)" },
                p: { xs: 1, sm: 0 },
                mt: 2
            }}
        >
            <CardContent>
                {/* Transaction ID */}
                <Box display="flex" alignItems="center" mb={1} flexWrap="wrap" gap={0.5}>
                    <CreditCard
                        sx={{
                            mr: 1,
                            color: "#1976d2",
                            fontSize: isMobile ? "1rem" : "1.2rem",
                        }}
                    />
                    <Typography variant={isMobile ? "body2" : "subtitle1"} fontWeight="bold">
                        Transaction ID: {transaction.id}
                    </Typography>
                </Box>

                {/* Type */}
                <Box display="flex" alignItems="center" mb={1} gap={0.5}>
                    <CheckCircle
                        sx={{
                            mr: 1,
                            color: "#4caf50",
                            fontSize: isMobile ? "1rem" : "1.2rem",
                        }}
                    />
                    <Typography variant={isMobile ? "body2" : "body1"}>
                        Type: {transaction.type}
                    </Typography>
                </Box>

                {/* Amount */}
                <Box display="flex" alignItems="center" mb={1} gap={0.5}>
                    <AttachMoney
                        sx={{
                            mr: 1,
                            color: transaction.type === "Credit" ? "#4caf50" : "#f44336",
                            fontSize: isMobile ? "1rem" : "1.2rem",
                        }}
                    />
                    <Typography
                        variant={isMobile ? "body2" : "body1"}
                        sx={{ display: "flex", alignItems: "center" }}
                    >
                        Amount:{" "}
                        <strong
                            style={{
                                color: transaction.type === "Credit" ? "#4caf50" : "#f44336",
                                marginLeft: "4px",
                            }}
                        >
                            ${transaction.amount.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                        </strong>
                    </Typography>
                </Box>

                {/* Balance */}
                <Box display="flex" alignItems="center" mb={1} gap={0.5}>
                    <AccountBalance
                        sx={{
                            mr: 1,
                            color: "#0288d1",
                            fontSize: isMobile ? "1rem" : "1.2rem",
                        }}
                    />
                    <Typography variant={isMobile ? "body2" : "body1"}>
                        Balance Remaining: $
                        {transaction.balance.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        })}
                    </Typography>
                </Box>

                {/* Time */}
                <Box display="flex" alignItems="center" gap={0.5}>
                    <AccessTime
                        sx={{
                            mr: 1,
                            color: "#757575",
                            fontSize: isMobile ? "1rem" : "1.2rem",
                        }}
                    />
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ wordBreak: "break-word" }}
                    >
                        Time: {transaction.time}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default Transaction;
