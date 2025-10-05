import React, { useEffect, useState } from 'react';
import {
  Modal, Box, Typography, Stack, IconButton,
  CircularProgress, Grid, Divider, Paper
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import transactionService from '../../../Services/transactionService';
import userService from '../../../Services/userService';
import { useSelector } from 'react-redux';

const AdminTransactionDetails = ({ data, onClose }) => {
  const [buyer, setBuyer] = useState(null);
  const [seller, setSeller] = useState(null);
  const [buyerTxnId, setBuyerTxnId] = useState('');
  const [sellerTxnId, setSellerTxnId] = useState('');
  const [loading, setLoading] = useState(true);
  const token = useSelector((state) => state.auth.token);

  const formatCurrency = (value) =>
    value ? `₹${parseFloat(value).toLocaleString('en-IN')}` : '—';

  const formatTxnId = (id) => {
    if (!id) return '—';
    const num = parseInt(id.toString().replace(/\D/g, '')) || 0;
    return `TX${num.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await transactionService.getBuyerAndSellerByCarId(data.carId, token);
        setBuyerTxnId(formatTxnId(result.buyerTransactionId));
        setSellerTxnId(formatTxnId(result.sellerTransactionId));

        const [buyerData, sellerData] = await Promise.all([
          userService.getUserById(result.buyerId, token),
          userService.getUserById(result.sellerId, token),
        ]);

        setBuyer(buyerData);
        setSeller(sellerData);
      } catch (err) {
        console.error('Error fetching buyer/seller info:', err);
      } finally {
        setLoading(false);
      }
    };

    if (data.carId && token) fetchUsers();
  }, [data.carId, token]);

  return (

    <Modal
      open
      onClose={onClose}
      sx={{
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          bgcolor: 'background.paper',
          p: 4,
          borderRadius: 3,
          boxShadow: 24,
          width: '90%',
          maxWidth: 800,
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <IconButton onClick={onClose} sx={{ position: 'absolute', top: 12, right: 12 }}>
          <CloseIcon />
        </IconButton>

        <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
          Transaction Overview
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Stack spacing={4}>
            {/* Car Details */}
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Car Information
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Typography><strong>Car:</strong> {data.carName} {data.model}</Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography><strong>Final Price:</strong> {formatCurrency(data.finalPrice)}</Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography><strong>Listed Price:</strong> {formatCurrency(data.expectedPrice)}</Typography>
                </Grid>
              </Grid>
            </Paper>

            {/* Buyer, Seller & Profit Details */}
            <Grid container spacing={3}>
              {/* Seller */}
              <Grid item xs={12} md={4}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Seller Details
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Stack spacing={1}>
                    <Typography><strong>Name:</strong> {seller?.UserName || '—'}</Typography>
                    <Typography><strong>Transaction ID:</strong> {sellerTxnId}</Typography>
                    <Typography><strong>Email:</strong> {seller?.Email || '—'}</Typography>
                    <Typography><strong>Phone:</strong> {seller?.PhoneNumber || '—'}</Typography>
                  </Stack>
                </Paper>
              </Grid>

              {/* Buyer */}
              <Grid item xs={12} md={4}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Buyer Details
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Stack spacing={1}>
                    <Typography><strong>Name:</strong> {buyer?.UserName || '—'}</Typography>
                    <Typography><strong>Transaction ID:</strong> {buyerTxnId}</Typography>
                    <Typography><strong>Email:</strong> {buyer?.Email || '—'}</Typography>
                    <Typography><strong>Phone:</strong> {buyer?.PhoneNumber || '—'}</Typography>
                  </Stack>
                </Paper>
              </Grid>

              {/* Profit */}
              <Grid item xs={12} md={4}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Profit Details
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Stack spacing={1}>
                    <Typography><strong>Final Price:</strong> {formatCurrency(data.finalPrice)}</Typography>
                    <Typography><strong>Listed Price:</strong> {formatCurrency(data.expectedPrice)}</Typography>
                    <Typography>
                      <strong>Profit Amount:</strong> {formatCurrency(data.finalPrice - data.expectedPrice)}
                    </Typography>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>

          </Stack>
        )}
      </Box>
    </Modal>

  );
};

export default AdminTransactionDetails;
