import React from 'react';
import { Modal, Box, Typography, Button, Stack } from '@mui/material';


const BuyConfirmationModal = ({ open, car, onClose, onConfirm }) => {
  return (
    <Modal open={open} onClose={onClose}
    sx={{
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          borderRadius: 2,
          p: 4,
          minWidth: 300
        }}
      >
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Confirm Purchase
        </Typography>
        <Typography gutterBottom>
          Proceed with buying <strong>{car.model}</strong>?
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
          <Button variant="outlined" onClick={onClose} color="secondary">
            Cancel
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={() => {
              onConfirm();
              onClose();
              setTimeout(() => {
                alert(`🎉 Congratulations on booking the ${car.model}!`);
              }, 100);
            }}
          >
            Continue
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default BuyConfirmationModal;