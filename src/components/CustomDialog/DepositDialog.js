import React, {useState} from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle, FormHelperText,
    TextField,
} from "@mui/material";

function DepositDialog({open, handleClose, balance, setBalance,  addTransaction}) {
    const [amount, setAmount] = useState("");
    const [errorText, setErrorText] = useState('')
    const handleDeposit = () => {
        const depositAmount = parseFloat(amount);

        //  Validate input
        if (isNaN(depositAmount) || depositAmount <= 0) {
            setErrorText("Please enter a valid deposit amount greater than zero.");
            return;
        }

        // Update balance
        const newBalance = balance + depositAmount;
        setBalance(newBalance);

        //Add transaction to local storage
        addTransaction("Credit", depositAmount, newBalance);

        // Reset and close
        setAmount("");
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth>
            <DialogTitle>Deposit</DialogTitle>
            <DialogContent>
                <DialogContentText>Enter the amount you wish to deposit:</DialogContentText>
                <TextField
                    fullWidth
                    autoFocus
                    color="primary"
                    type="number"
                    label="Amount"
                    margin="dense"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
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
                <Button onClick={handleDeposit} color='success' variant="contained">
                    Deposit
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default DepositDialog;
