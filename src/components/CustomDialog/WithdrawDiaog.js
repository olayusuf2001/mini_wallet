import React, { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    FormHelperText,
    TextField,
} from "@mui/material";

function WithdrawDialog({ open, handleClose, balance, setBalance, addTransaction }) {
    const [amount, setAmount] = useState("");
    const [errorText, setErrorText] = useState("");

    const handleWithdrawal = () => {
        const withdrawAmount = parseFloat(amount);

        // Validation
        if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
            setErrorText("Please enter a valid amount greater than zero.");
            return;
        }

        if (withdrawAmount > balance) {
            setErrorText("Insufficient funds. You cannot withdraw more than your balance.");
            return;
        }

        // Calculate and update balance
        const newBalance = Math.max(balance - withdrawAmount, 0);
        setBalance(newBalance);

        // Add to transaction history
        addTransaction("Debit", withdrawAmount, newBalance);

        // Reset states
        setAmount("");
        setErrorText("");
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth>
            <DialogTitle>Withdraw</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Enter the amount you wish to withdraw:
                </DialogContentText>

                <TextField
                    fullWidth
                    autoFocus
                    color="primary"
                    type="number"
                    label="Amount"
                    margin="dense"
                    value={amount}
                    onChange={(e) => {
                        setAmount(e.target.value);
                        setErrorText(""); // Clear error on change
                    }}
                    InputLabelProps={{ shrink: true }}
                />

                {errorText && (
                    <FormHelperText error>
                        {errorText}
                    </FormHelperText>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} color="error">
                    Cancel
                </Button>
                <Button variant="contained" color='error' onClick={handleWithdrawal}>
                    Withdraw
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default WithdrawDialog;
