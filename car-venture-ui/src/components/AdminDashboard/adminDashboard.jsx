import React, { useState } from 'react';
import { Box, Tabs, Tab, Typography, Paper } from '@mui/material';
import AvailableCars from './carList/carsList';
import SellRequestedCars from './sellRequests/sellRequestedcars';


const AdminDashboard = () => {
  const [tabIndex, setTabIndex] = useState(0);

  const handleChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Box sx={{ width: '100%', p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Paper elevation={2} sx={{ borderRadius: 2 }}>
        <Tabs
          value={tabIndex}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
        >
          <Tab label="Cars for Sale" />
          <Tab label="Seller Requests" />
          
        </Tabs>
      </Paper>

      <Box sx={{ mt: 3 }}>
        {tabIndex === 0 && <AvailableCars />}
        {tabIndex === 1 && <SellRequestedCars />}
        
      </Box>
    </Box>
  );
};

export default AdminDashboard;
