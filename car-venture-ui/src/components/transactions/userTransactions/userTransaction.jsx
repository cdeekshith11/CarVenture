import React, { useEffect, useState } from 'react';
import {
  Box, ToggleButton, ToggleButtonGroup, Typography, CircularProgress
} from '@mui/material';
import { useSelector } from 'react-redux';
import transactionService from '../../../Services/transactionService';
import { fetchCars } from '../../../Services/carServices';
import UserTransactionTable from './UserTransactionTable';

const UserTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('sell');

  const userId = useSelector((state) => state.auth.userId);
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const fetchTransactionsWithCarData = async () => {
      try {
        const txns = await transactionService.getTransactionsByUserId(userId, token);
        const cars = await fetchCars();

        const enriched = txns.map((txn) => {
          const car = cars.find((c) => c.carId === txn.carId);
          return {
            ...txn,
            carName: car?.carName || 'N/A',
            model: car?.model || '',
            brand: car?.brand || '',
            boughtAt: car?.finalPrice || 0,
            soldAt: car?.expectedPrice || 0,
          };
        });

        setTransactions(enriched);
        setFiltered(enriched.filter((t) => t.transactionType === view));
      } catch (error) {
        console.error('Error fetching user transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    if (userId && token) fetchTransactionsWithCarData();
  }, [userId, token]);

  useEffect(() => {
    setFiltered(transactions.filter((t) => t.transactionType === view));
  }, [view, transactions]);

  const handleToggle = (_, newView) => {
    if (newView !== null) setView(newView);
  };

  return (
    <Box sx={{ p: 4, backgroundColor: '#ffffff', minHeight: '100vh', color: '#000' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, maxWidth: '1000px', mx: 'auto' }}>
        <Typography variant="h5" fontWeight="bold">
          My Transactions
        </Typography>
        <ToggleButtonGroup value={view} exclusive onChange={handleToggle}>
          <ToggleButton
            value="sell"
            sx={{
              color: '#000',
              borderColor: '#000',
              '&.Mui-selected': {
                backgroundColor: '#000',
                color: '#fff',
              },
            }}
          >
            Sold
          </ToggleButton>
          <ToggleButton
            value="buy"
            sx={{
              color: '#000',
              borderColor: '#000',
              '&.Mui-selected': {
                backgroundColor: '#000',
                color: '#fff',
              },
            }}
          >
            Purchased
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress sx={{ color: '#000' }} />
        </Box>
      ) : (
        <UserTransactionTable transactions={filtered} onReviewSubmit={(updatedTxn) => {
          setTransactions((prev) =>
            prev.map((txn) =>
              txn.transactionId === updatedTxn.transactionId ? updatedTxn : txn
            )
          );
        }} />
      )}
    </Box>
  );
};

export default UserTransactions;
