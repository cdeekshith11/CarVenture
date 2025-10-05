import React from 'react';
import {
  Avatar, Menu, MenuItem, IconButton, Tooltip
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../appstate/appslicer/authSlice' 
import { useNavigate } from 'react-router-dom';
import userService from '../../Services/userService';
import { useEffect, useState } from 'react';


const UserAvatarMenu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const role = useSelector((state) => state.auth.role);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [userEmail, setUserEmail] = useState('');

  const isAdmin = role === 'Admin' ? true : false;

  useEffect(() => {
    const fetchUserEmail = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const token = localStorage.getItem("authToken");
        if (userId && token) {
          const user = await userService.getUserById(userId, token);
          setUserEmail(user.Email); 
        }
      } catch (err) {
        console.error("Error fetching user:", err.message);
      }
    };

    fetchUserEmail();
  }, []);

  const firstLetter = userEmail ? userEmail.charAt(0).toUpperCase() : 'U';

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    navigate('profile');
    handleClose();
  };

  const handleMyCars = () => {
    navigate('/mycars');
    handleClose();
  };

  const handleMyTransaction = () => {
    if(!isAdmin){
      navigate('/usertransactions');
    }
    else{
      navigate('/admintransactions');
    }
    
    handleClose();
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    handleClose();
  };

  return (
    <>
      <Tooltip title="Account settings">
        <IconButton data-testid="avatar-button" onClick={handleClick} size="small" sx={{ ml: 2 }}>
          <Avatar sx={{ bgcolor: 'black', width: 40, height: 40 }}>
            {firstLetter}
          </Avatar>
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 3,
          sx: {
            mt: 1.5,
            minWidth: 150,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleProfile}>Profile</MenuItem>
        {role==="User" && <MenuItem onClick={handleMyCars}>My Cars</MenuItem>}
        <MenuItem onClick={handleMyTransaction}>Transactions</MenuItem>
        <MenuItem onClick={handleLogout} sx={{ color: 'red' }}>Logout</MenuItem>
      </Menu>
    </>
  );
};

export default UserAvatarMenu;
