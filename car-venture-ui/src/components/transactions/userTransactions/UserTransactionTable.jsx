import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, Paper, TableContainer, Button,
  Typography, Box
} from '@mui/material';
import { useSelector } from 'react-redux';
import TransactionReviewDialog from './TransactionReviewDialog';
import transactionService from '../../../Services/transactionService';

const UserTransactionTable = ({ transactions,onReviewSubmit }) => {
  const token = useSelector((state) => state.auth.token);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTxnId, setSelectedTxnId] = useState(null);

  const formatCurrency = (value) =>
    value ? `₹${parseFloat(value).toLocaleString('en-IN')}` : '—';

  const formatTxnId = (id) => {
    if (typeof id === 'number') return `TX${id.toString().padStart(2, '0')}`;
    const num = parseInt(id?.toString().replace(/\D/g, '')) || 0;
    return `TX${num.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  };

  const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const handleOpenDialog = (id) => {
    setSelectedTxnId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedTxnId(null);
  };

  const handleSubmitReview = async (reviewData) => {
    try {
      const response = await transactionService.updateReviewAndRating(selectedTxnId, reviewData, token);

      const updatedTxn = transactions.find(t => t.transactionId === selectedTxnId);
      if (updatedTxn) {
        onReviewSubmit({
          ...updatedTxn,
          review: reviewData.review,
          rating: reviewData.rating,
        });
      }

      handleCloseDialog();
    } catch (err) {
      console.error("Review submission failed:", err.message);
    }
  };

  if (!transactions || transactions.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Typography variant="h6" color="text.secondary">
          No transactions to display
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{
          maxWidth: 1000,
          mx: 'auto',
          mt: 2,
          backgroundColor: '#f9f9f9',
          color: '#000',
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e0e0e0' }}>
              <TableCell><strong>Transaction ID</strong></TableCell>
              <TableCell><strong>Car</strong></TableCell>
              <TableCell><strong>Brand</strong></TableCell>
              <TableCell><strong>Amount</strong></TableCell>
              <TableCell><strong>Date & Time</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((txn) => {
              const isSuccess = txn.transactionStatus?.toLowerCase() === 'success';
              const isReviewed = txn.rating > 0 || (txn.review && txn.review.trim());
              
              return (
                <TableRow key={txn.transactionId} hover sx={{ '&:hover': { backgroundColor: '#f1f1f1' } }}>
                  <TableCell>{formatTxnId(txn.transactionId)}</TableCell>
                  <TableCell>{txn.carName} {txn.model}</TableCell>
                  <TableCell>{txn.brand}</TableCell>
                  <TableCell>
                    {txn.transactionType === 'sell'
                      ? formatCurrency(txn.soldAt)
                      : formatCurrency(txn.boughtAt)}
                  </TableCell>
                  <TableCell>{formatDate(txn.transactionTime)}</TableCell>
                  <TableCell>{capitalize(txn.transactionStatus) || 'Pending'}</TableCell>
                  <TableCell>
                    {isSuccess && (
                      <Button
                        variant="contained"
                        size="small"
                        disabled={isReviewed}
                        sx={{
                          whiteSpace: 'nowrap',
                          width: '100%',
                          backgroundColor: isReviewed
                            ? '#9e9e9e'
                            : txn.transactionType === 'sell'
                              ? '#2e7d32'
                              : '#1565c0',
                          color: '#fff',
                          textTransform: 'none',
                          fontWeight: 'bold',
                          '&:hover': {
                            backgroundColor: isReviewed
                              ? '#9e9e9e'
                              : txn.transactionType === 'sell'
                                ? '#1b5e20'
                                : '#0d47a1',
                          },
                        }}
                        onClick={() => handleOpenDialog(txn.transactionId)}
                      >
                        {isReviewed ? 'Review Submitted' : 'Review'}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TransactionReviewDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitReview}
      />
    </>
  );
};

export default UserTransactionTable;
