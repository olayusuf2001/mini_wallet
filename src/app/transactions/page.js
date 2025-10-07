"use client";
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Transaction from "@/components/TransactionCard";

function Page() {
    // Load all transactions from localStorage
    const [transactions, setTransactions] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("wallet_transactions");
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    return (
        <Box>
            {/* Page Title */}
            <Typography
                mb={2}
                sx={{
                    fontSize: { xs: "1.2rem", sm: "1.4rem" },
                    fontWeight: 600,
                    textAlign: "center",
                    mb: 3,
                }}
            >
                All Transactions
            </Typography>

            {/* Transaction List */}
            {transactions.length > 0 ? (
                transactions
                    .slice()
                    .reverse()
                    .map((transaction, index) => (
                        <Transaction
                            key={transaction.id || index}
                            transaction={transaction}
                        />
                    ))
            ) : (
                <Typography
                    sx={{
                        textAlign: "center",
                        fontSize: { xs: "0.95rem", sm: "1.05rem" },
                        color: "text.secondary",
                        mt: 3,
                    }}
                >
                    No transactions yet
                </Typography>
            )}
        </Box>
    );
}

export default Page;
