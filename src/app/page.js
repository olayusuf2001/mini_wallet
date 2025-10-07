"use client";
import React, { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Link,
    FormControl,
    Select,
    MenuItem,
    CircularProgress,
} from "@mui/material";
import NextLink from "next/link";
import ArrowForward from "@mui/icons-material/ArrowForwardIos";
import Transaction from "@/components/TransactionCard";
import CustomWithdrawButton from "@/components/CustomButtons/CustomWithdrawButton";
import CustomDepositButton from "@/components/CustomButtons/CustomDepositButton";
import WithdrawDialog from "@/components/CustomDialog/WithdrawDiaog";
import DepositDialog from "@/components/CustomDialog/DepositDialog";
import { formatWalletBalance } from "@/utils/formatWalletBalance";
import { useQuery } from "@tanstack/react-query";
import { fetchExchangeRate } from "@/api/api";

export default function Page() {
    // === Dialog Control (Deposit / Withdraw) ===
    const [open, setOpen] = useState(false);
    const [dialogType, setDialogType] = useState("");

    // === Core Wallet States ===
    // Base balance stored in USD (default 1000)
    const [baseBalance, setBaseBalance] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("wallet_base_balance");
            return saved ? parseFloat(saved) : 1000;
        }
        return 1000;
    });

    // Current currency (default USD)
    const [currency, setCurrency] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("wallet_currency") || "USD";
        }
        return "USD";
    });

    // List of past transactions
    const [transactions, setTransactions] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("wallet_transactions");
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    // The displayed balance after conversion
    const [customerBalance, setCustomerBalance] = useState(1000);

    // === Fetch exchange rates using React Query ===
    const { data: rates = {}, isLoading, isError, error } = useQuery({
        queryKey: ["exchange_rates"],
        queryFn: fetchExchangeRate,
        refetchInterval: 60000, // refresh every minute
    });

    // === Load saved data on mount ===
    useEffect(() => {
        if (typeof window !== "undefined") {
            const savedBase = localStorage.getItem("wallet_base_balance");
            const savedCurrency = localStorage.getItem("wallet_currency");
            const savedTransactions = localStorage.getItem("wallet_transactions");

            if (savedBase) setBaseBalance(parseFloat(savedBase));
            if (savedCurrency) setCurrency(savedCurrency);
            if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
        }
    }, []);

    // === Update displayed balance whenever base/currency changes ===
    useEffect(() => {
        if (rates && rates[currency]) {
            const converted = baseBalance * parseFloat(rates[currency]);
            setCustomerBalance(converted);
        }
    }, [baseBalance, currency, rates]);

    // === Persist data to localStorage whenever state updates ===
    useEffect(() => {
        if (typeof window !== "undefined") {
            localStorage.setItem("wallet_base_balance", baseBalance.toString());
            localStorage.setItem("wallet_currency", currency);
            localStorage.setItem("wallet_transactions", JSON.stringify(transactions));
        }
    }, [baseBalance, currency, transactions]);

    // === Handle opening/closing deposit/withdraw dialogs ===
    const handleClickOpen = (type) => {
        setDialogType(type);
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    // === Add a new transaction ===
    const addTransaction = (type, amount, newBalance) => {
        const transaction = {
            id: Math.random().toString(36).substr(2, 10),
            type, // "deposit" or "withdraw"
            amount: parseFloat(amount),
            balance: newBalance,
            time: new Date().toLocaleString(), // timestamp
        };
        setTransactions((prev) => [...prev, transaction]);
    };

    // === Currency selector handler ===
    const handleCurrencyChange = (event) => {
        const selectedCurrency = event.target.value;
        setCurrency(selectedCurrency);
    };

    // === Loading and Error States ===
    if (isLoading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
                <CircularProgress />
            </Box>
        );

    if (isError)
        return (
            <Typography
                sx={{
                    textAlign: "center",
                    color: "error.main",
                    fontSize: { xs: "0.95rem", sm: "1.1rem" },
                    mt: 5,
                }}
            >
                Failed to fetch exchange rates: {error.message}
            </Typography>
        );

    // === Main UI ===
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 4, sm: 5 } }}>
            {/* === Balance Section === */}
            <Box
                sx={{
                    backgroundColor: "#000",
                    color: "#fff",
                    p: { xs: 2.5, sm: 3 },
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 2,
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        fontSize: { xs: "1.4rem", sm: "1.6rem" },
                        wordBreak: "break-word",
                    }}
                >
                    {currency} {formatWalletBalance(customerBalance)}
                </Typography>

                {/* === Currency Dropdown === */}
                <FormControl
                    sx={{
                        minWidth: 120,
                        bgcolor: "white",
                        borderRadius: 1,
                        "& .MuiSelect-select": { py: 1 },
                    }}
                >
                    <Select
                        value={currency}
                        onChange={handleCurrencyChange}
                        displayEmpty
                        inputProps={{ "aria-label": "Select currency" }}
                        sx={{ fontSize: { xs: "0.9rem", sm: "1rem" } }}
                    >
                        {Object.keys(rates || {}).map((key) => (
                            <MenuItem key={key} value={key}>
                                {key}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            {/* === Deposit / Withdraw Buttons === */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "center",
                    alignItems: "center",
                    gap: { xs: 2.5, sm: 3 },
                }}
            >
                {/* Withdraw Button */}
                <CustomWithdrawButton handleClickOpen={handleClickOpen} />
                {dialogType === "withdraw" && (
                    <WithdrawDialog
                        open={open}
                        handleClose={handleClose}
                        balance={baseBalance}
                        setBalance={setBaseBalance}
                        addTransaction={addTransaction}
                    />
                )}

                {/* Deposit Button */}
                <CustomDepositButton handleClickOpen={handleClickOpen} />
                {dialogType === "deposit" && (
                    <DepositDialog
                        open={open}
                        handleClose={handleClose}
                        balance={baseBalance}
                        setBalance={setBaseBalance}
                        addTransaction={addTransaction}
                    />
                )}
            </Box>

            {/* === Recent Transactions Preview === */}
            <Box sx={{ mt: 1 }}>
                <Link
                    component={NextLink}
                    href="/transactions"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        fontWeight: 500,
                        color: "primary.main",
                        fontSize: { xs: "1rem", sm: "1.1rem" },
                        textDecoration: "none",
                        transition: "color 0.2s ease",
                        "&:hover": {
                            textDecoration: "underline",
                            color: "primary.dark",
                        },
                    }}
                >
                    View All Transactions
                    <ArrowForward fontSize="small" />
                </Link>

                {/* Display lastest 5 transactions */}
                {transactions.length > 0 ? (
                    transactions
                        .slice(-5)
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
        </Box>
    );
}
