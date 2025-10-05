import React, { useState } from 'react';
import { Modal, Box, Typography, TextField, Button, Stack } from '@mui/material';

const ReviewForm = ({ open, car, onClose, onSubmit }) => {
  const [review, setReview] = useState('');

  const handleSubmit = () => {
    if (review.trim()) {
      onSubmit({ carId: car.id, review });
      setReview('');
      onClose();
      setTimeout(() => {
        alert(` Thanks for reviewing the ${car.model}:\n"${review}"`);
      }, 100);
    } else {
      alert("Please enter a comment..");
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          boxShadow: 24,
          borderRadius: 2,
          p: 4,
          minWidth: 300
        }}
      >
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Write a Review / comment
        </Typography>
        <TextField
          label="Your Review/comments"
          multiline
          rows={4}
          value={review}
          onChange={(e) => setReview(e.target.value)}
          fullWidth
        />
        <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default ReviewForm;
