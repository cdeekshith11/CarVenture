import React, { useEffect, useState, useMemo } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Typography, Box, CircularProgress, Divider,
  List, ListItem, ListItemAvatar, ListItemText,
  Avatar, IconButton
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  CreditCard, AccountBalance, Payment,
  Smartphone, Close, ArrowBack
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useSelector } from "react-redux";
import Snackbar from "@mui/material/Snackbar";
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

import transactionService from "../../Services/transactionService";
import userService from "../../Services/userService";
import { updateCarStatus } from "../../Services/adminServices";
import { updateCarPrice } from "../../Services/carServices";
import { getTestDrivesByUserId, updateTestDriveStatus } from "../../Services/testdriveServices";

const PaymentGateway = ({ open, onClose, amount, onSuccess, car, setRefresh }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upiId, setUpiId] = useState('');
  const [user, setUser] = useState({});
  const token = useSelector((state) => state.auth.token);

  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");


  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if (userId && token) {
          const fetchedUser = await userService.getUserById(userId, token);
          setUser(fetchedUser);
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };

    if (open) fetchUser();
  }, [open, token]);

  const fees = useMemo(() => {
    if (!amount || isNaN(amount)) {
      return { subtotal: 0, platformFee: 0, gst: 0, total: 0 };
    }
    const platformFee = amount * 0.02;
    const gst = platformFee * 0.18;
    return {
      subtotal: amount,
      platformFee,
      gst,
      total: amount + platformFee + gst
    };
  }, [amount]);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const finalPrice = fees.total;

      // 1. Buyer transaction
      await transactionService.createTransaction({
        userId: user?.UserId,
        carId: car.carId,
        transactionTime: new Date().toISOString(),
        transactionType: "buy",
        transactionStatus: "Success",
        review: "",
        rating: null
      }, token);

      // 2. Update car status to 'sold'
      await updateCarStatus(car.carId, "booked");

      // 3. Update price
      await updateCarPrice(car.carId, finalPrice, token);

      // 4. Update test drive (if exists)
      const testDrives = await getTestDrivesByUserId(user.UserId);
      const match = testDrives.find(td => td.carId === car.carId && td.status === "completed");
      if (match) {
        await updateTestDriveStatus(match.testDriveId, "sold");
      }

      // 5. Update seller transaction if available
      try {
        const sellerTxn = await transactionService.getSellTransactionByCarId(car.carId, token);
        if (sellerTxn?.transactionId) {
          await transactionService.updateTransaction(sellerTxn.transactionId, {
            transactionTime: new Date().toISOString(),
            transactionStatus: "Success"
          }, token);
        }
      } catch (err) {
        if (err.response?.status === 404) {
          console.warn("No seller transaction found — skipping update.");
        } else {
          console.error("Error updating seller transaction:", err);
        }
      }

      setIsProcessing(false);
      setIsSuccess(true);
      setRefresh(true);
    } catch (err) {
      console.error("Booking failed:", err);
      setErrorMessage("Something went wrong during booking. Please try again.");
      setShowErrorAlert(true);
      setIsProcessing(false);
    }
  };

  const paymentMethods = [
    { id: 'card', icon: <CreditCard />, name: 'Credit/Debit Card' },
    { id: 'netbanking', icon: <AccountBalance />, name: 'Net Banking' },
    { id: 'upi', icon: <Payment />, name: 'UPI' },
    { id: 'wallet', icon: <Smartphone />, name: 'Mobile Wallets' }
  ];

  const banks = [
    { id: 'sbi', name: 'State Bank of India', logo: '/bank-logos/sbi.png' },
    { id: 'hdfc', name: 'HDFC Bank', logo: '/bank-logos/hdfc.png' },
    { id: 'icici', name: 'ICICI Bank', logo: '/bank-logos/icici.png' },
    { id: 'axis', name: 'Axis Bank', logo: '/bank-logos/axis.png' }
  ];

  const wallets = [
    { id: 'paytm', name: 'Paytm', logo: '/wallet-logos/paytm.png' },
    { id: 'phonepe', name: 'PhonePe', logo: '/wallet-logos/phonepe.png' },
    { id: 'amazonpay', name: 'Amazon Pay', logo: '/wallet-logos/amazonpay.png' }
  ];

  const renderCardPayment = () => (
    <Box sx={{ mt: 2 }}>
      <TextField fullWidth label="Card Number" value={cardDetails.number}
        onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
        sx={{ mb: 2 }} />
      <Box display="flex" gap={2}>
        <TextField fullWidth label="Expiry Date" value={cardDetails.expiry}
          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })} />
        <TextField fullWidth label="CVV" type="password" value={cardDetails.cvv}
          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })} />
      </Box>
      <TextField fullWidth label="Cardholder Name" value={cardDetails.name}
        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
        sx={{ mt: 2 }} />
    </Box>
  );

  const renderUpiPayment = () => (
    <Box sx={{ mt: 2 }}>
      <TextField fullWidth label="UPI ID" placeholder="name@upi"
        value={upiId} onChange={(e) => setUpiId(e.target.value)} />
    </Box>
  );

  const renderNetBanking = () => (
    <List>
      {banks.map((bank) => (
        <ListItem key={bank.id} button onClick={() => setSelectedMethod(bank.id)}>
          <ListItemAvatar>
            <Avatar src={bank.logo} alt={bank.name} />
          </ListItemAvatar>
          <ListItemText primary={bank.name} />
        </ListItem>
      ))}
    </List>
  );

  const renderWallets = () => (
    <Box display="flex" flexWrap="wrap" gap={2}>
      {wallets.map((wallet) => (
        <Button key={wallet.id} variant="outlined" onClick={() => setSelectedMethod(wallet.id)}
          sx={{ flex: '1 1 120px', height: 80 }}>
          <Box display="flex" flexDirection="column" alignItems="center">
            <Avatar src={wallet.logo} sx={{ width: 40, height: 40, mb: 1 }} />
            <Typography variant="caption">{wallet.name}</Typography>
          </Box>
        </Button>
      ))}
    </Box>
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      {isSuccess ? (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.3 }}>
            <CheckCircleIcon color="success" sx={{ fontSize: 80, mb: 2 }} />
          </motion.div>
          <Typography variant="h5">Payment Successful!</Typography>
          <Typography sx={{ mt: 1, mb: 3 }}>
            Your {car?.carName} has been successfully booked.
          </Typography>
          <Button variant="contained" onClick={() => { onSuccess(); onClose(); }}>
            Continue to Dashboard
          </Button>
        </Box>
      ) : (
        <>
          <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
            <Box display="flex" alignItems="center">
              {activeTab > 0 && (
                <IconButton onClick={() => setActiveTab(0)} color="inherit" sx={{ mr: 1 }}>
                  <ArrowBack />
                </IconButton>
              )}
              <Typography variant="h6">Complete Payment</Typography>
              <Box flexGrow={1} />
              <IconButton onClick={onClose} color="inherit">
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>

          <DialogContent dividers>
            <Box sx={{ p: 2 }}>
              {!car || !amount ? (
                <Typography>Loading car details...</Typography>
              ) : (
                <>
                  <Typography variant="subtitle1">{car?.carName} ({car?.year})</Typography>
                  <Divider sx={{ my: 2 }} />
                  <Box display="flex" justifyContent="space-between">
                    <Typography>Car Price</Typography>
                    <Typography>₹{fees.subtotal.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography>Platform Fee (2%)</Typography>
                    <Typography>₹{fees.platformFee.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography>GST (18%)</Typography>
                    <Typography>₹{fees.gst.toLocaleString('en-IN')}</Typography>
                  </Box>
                  <Divider sx={{ my: 1 }} />
                  <Box display="flex" justifyContent="space-between">
                    <Typography>Total</Typography>
                    <Typography fontWeight="bold">₹{fees.total.toLocaleString('en-IN')}</Typography>
                  </Box>

                  {activeTab === 0 && (
                    <>
                      <Typography variant="subtitle2" sx={{ mt: 3 }}>Choose Payment Method</Typography>
                      <List>
                        {paymentMethods.map((method, index) => (
                          <ListItem key={method.id} button onClick={() => setActiveTab(index + 1)}>
                            <ListItemAvatar>
                              <Avatar>{method.icon}</Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={method.name} />
                          </ListItem>
                        ))}
                      </List>
                    </>
                  )}

                  {activeTab === 1 && renderCardPayment()}
                  {activeTab === 2 && renderNetBanking()}
                  {activeTab === 3 && renderUpiPayment()}
                  {activeTab === 4 && renderWallets()}
                </>
              )}
            </Box>
          </DialogContent>

          {activeTab > 0 && (
            <DialogActions>
              <Button onClick={() => setActiveTab(0)}>Back</Button>
              <Button
                variant="contained"
                onClick={handlePayment}
                disabled={
                  isProcessing ||
                  (activeTab === 1 && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name)) ||
                  (activeTab === 3 && !upiId) ||
                  (activeTab !== 1 && activeTab !== 3 && !selectedMethod)
                }
                fullWidth
              >
                {isProcessing ? <CircularProgress size={24} color="inherit" /> : `Pay ₹${fees.total.toLocaleString()}`}
              </Button>
            </DialogActions>
          )}
        </>
      )}
      <Snackbar
        open={showErrorAlert}
        autoHideDuration={4000}
        onClose={() => setShowErrorAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setShowErrorAlert(false)}
          severity="error"
          sx={{ width: '100%' }}
        >
          <AlertTitle>Error</AlertTitle>
          {errorMessage}
        </Alert>
      </Snackbar>

    </Dialog>
  );
};

export default PaymentGateway;
