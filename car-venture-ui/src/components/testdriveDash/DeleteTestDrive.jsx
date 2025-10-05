import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from '@mui/material';
import { cancelTestDrive } from "../../Services/testdriveServices";

const CancelDialog = ({ open, car, onClose, onConfirm, setRefresh }) => {
  // const handleCancel = async () => {
  //   try {
  //     await cancelTestDrive(car.id); // Assuming your service has this function
  //     onConfirm(); // This will trigger the refresh
  //   } catch (error) {
  //     console.error("Failed to cancel test drive:", error);
  //   }
  // };
  const handleCancel = async () => {
    try {
      await cancelTestDrive(car.id); // Assuming your service deletes by testDriveId
      setRefresh(true);
      onConfirm(); // Trigger refresh
      onClose();   // Close the dialog after deletion
    } catch (error) {
      console.error("Failed to cancel test drive:", error);
    }
  };
  
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Cancel Test Drive</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to cancel the test drive for {car?.model}?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>No</Button>
        <Button onClick={handleCancel} color="error">
          Yes, Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CancelDialog;