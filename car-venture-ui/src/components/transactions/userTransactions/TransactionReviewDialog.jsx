// TransactionReviewDialog.jsx
import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Rating, Typography, Box
} from '@mui/material';

const TransactionReviewDialog = ({ open, onClose, onSubmit }) => {
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0);
  const [error, setError] = useState('');
  

  const handleSubmit = () => {
    const wordCount = reviewText.trim().split(/\s+/).length;
    if (rating < 1 || rating > 5) {
      setError('Rating is required (1-5 stars)');
    } else if (!reviewText.trim()) {
      setError('Review cannot be empty');
    } else if (wordCount > 100) {
      setError('Review should not exceed 100 words');
    } else {
      setError('');
      onSubmit({ review: reviewText.trim(), rating });
      onClose();
      setReviewText('');
      setRating(0);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ backgroundColor: '#000', color: '#fff' }}>
        Leave a Review
      </DialogTitle>
      <DialogContent sx={{ backgroundColor: '#f9f9f9', color: '#000' }}>
        <Box mb={2}>
          <Typography variant="subtitle1" gutterBottom>
            How would you rate your experience?
          </Typography>
          <Rating
            value={rating}
            onChange={(_, newValue) => setRating(newValue)}
            size="large"
          />
        </Box>
        <TextField
          multiline
          fullWidth
          rows={4}
          label="Write your review (max 100 words)"
          variant="outlined"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />
        {error && (
          <Typography color="error" variant="body2" mt={1}>
            {error}
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ backgroundColor: '#f9f9f9' }}>
        <Button onClick={onClose} sx={{ color: '#000' }}>
          Cancel
        </Button>
        <Button
  onClick={handleSubmit}
  variant="contained"
  disabled={!rating || reviewText.trim().split(/\s+/).length > 100 || !reviewText.trim()}
  sx={{
    backgroundColor: '#000',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#333'
    }
  }}
>
  Submit Review
</Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionReviewDialog;
