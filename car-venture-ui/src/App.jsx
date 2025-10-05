import './App.css';
import { RouterProvider } from 'react-router-dom';
import AppRouter from './Route/Route';
import { loadUserFromToken } from "./appstate/appslicer/authSlice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Box, CircularProgress, Typography } from '@mui/material';

function App() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userId = localStorage.getItem("userId");

    if (token && userId) {
      dispatch(loadUserFromToken({ token, userId }));
    }

    const delay = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds delay
  
    return () => clearTimeout(delay);

    setLoading(false);
  }, [dispatch]);

  if (loading) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fff', 
        }}
      >
        <CircularProgress size={60} thickness={5} sx={{ color: '#000' }} />
        <Typography variant="h6" sx={{ mt: 2, color: '#000' }}>
          Loading...
        </Typography>
      </Box>
    );
  }

  return <RouterProvider router={AppRouter} />;
}

export default App;
