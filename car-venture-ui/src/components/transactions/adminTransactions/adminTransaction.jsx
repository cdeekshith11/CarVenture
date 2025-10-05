import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import AdminTransactionTable from './AdminTransactionTable';
import transactionService from '../../../Services/transactionService';
import { fetchCars } from '../../../Services/carServices';
import { useSelector } from 'react-redux';

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const fetchAllTransactions = async () => {
      try {
        const txns = await transactionService.getAllTransactions(token);
        const cars = await fetchCars();

        const seenCarIds = new Set();
        const successTxns = txns.filter((t) => {
          const isSuccess = t.transactionStatus?.toLowerCase() === 'success';
          if (isSuccess && !seenCarIds.has(t.carId)) {
            seenCarIds.add(t.carId);
            return true;
          }
          return false;
        });

        const enrichedTxns = successTxns.map((txn) => {
          const car = cars.find((c) => c.carId === txn.carId);
          return {
            ...txn,
            carName: car?.carName || 'N/A',
            brand: car?.brand || 'N/A',
            model: car?.model || 'N/A',
            finalPrice: car?.finalPrice || 0,
            expectedPrice: car?.expectedPrice || 0,
          };
        });

        setTransactions(enrichedTxns);
      } catch (error) {
        console.error('Error fetching admin transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchAllTransactions();
  }, [token]);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom fontWeight="bold" align="center">
        Admin Dashboard - Transaction Records
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <AdminTransactionTable transactions={transactions} />
      )}
    </Box>
  );
};

export default AdminTransactions;
