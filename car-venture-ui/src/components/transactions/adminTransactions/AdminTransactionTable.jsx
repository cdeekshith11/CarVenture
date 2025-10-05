import React, { useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, Paper, Button, TableContainer,
  TablePagination, Typography, Box
} from '@mui/material';
import AdminTransactionDetails from './AdminTransactiondetails';

const AdminTransactionTable = ({ transactions }) => {
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  const handleChangePage = (_, newPage) => setPage(newPage);

  const formatCurrency = (value) =>
    value ? `₹${parseFloat(value).toLocaleString('en-IN')}` : '—';

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  };

  const getProfitAmount = (final, expected) =>
    `₹${(final - expected).toLocaleString('en-IN')}`;

  return (
    <>
      <TableContainer component={Paper} sx={{ maxWidth: 1100, mx: 'auto', mt: 4 }}>
        <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold' }}>
          Successful Transactions
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Car Name</strong></TableCell>
              <TableCell><strong>Brand</strong></TableCell>
              <TableCell><strong>Model</strong></TableCell>
              <TableCell><strong>Transaction Time</strong></TableCell>
              <TableCell><strong>Final Price</strong></TableCell>
              <TableCell><strong>Profit</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((txn) => (
                <TableRow key={txn.transactionId}>
                  <TableCell>{txn.carName}</TableCell>
                  <TableCell>{txn.brand}</TableCell>
                  <TableCell>{txn.model}</TableCell>
                  <TableCell>{formatDate(txn.transactionTime)}</TableCell>
                  <TableCell>{formatCurrency(txn.finalPrice)}</TableCell>
                  <TableCell>{getProfitAmount(txn.finalPrice, txn.expectedPrice)}</TableCell>
                  <TableCell>
                    <Button variant="outlined" onClick={() => setSelectedTxn(txn)}>
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>

        <TablePagination
          rowsPerPageOptions={[10]}
          component="div"
          count={transactions.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
        />
      </TableContainer>

      {selectedTxn && (
        <AdminTransactionDetails
          data={selectedTxn}
          onClose={() => setSelectedTxn(null)}
        />
      )}
    </>
  );
};

export default AdminTransactionTable;
