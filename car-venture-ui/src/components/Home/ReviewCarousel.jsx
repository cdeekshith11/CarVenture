import React, { useState, useEffect } from 'react';
import {
  Box, Card, Typography, IconButton,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import transactionService from '../../Services/transactionService';
import userService from '../../Services/userService';
import { useSelector } from 'react-redux';

const ReviewCarousel = () => {
  const token = useSelector((state) => state.auth.token);
  const [reviews, setReviews] = useState([]);
  const [index, setIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const getVisibleReviews = () => {
    if (reviews.length === 0) return [];
    return Array.from({ length: visibleCount }, (_, i) => {
      return reviews[(index + i) % reviews.length];
    });
  };

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const allTxns = await transactionService.getAllTransactions(token);

        const recentWithReview = allTxns
          .filter(t => t.review && t.rating)
          .sort((a, b) => new Date(b.transactionTime) - new Date(a.transactionTime));

        const uniqueMap = new Map();
        for (const txn of recentWithReview) {
          if (!uniqueMap.has(txn.userId)) {
            uniqueMap.set(txn.userId, txn);
          }
          if (uniqueMap.size >= 6) break;
        }

        const filteredTxns = Array.from(uniqueMap.values());

        const resolvedReviews = await Promise.all(
          filteredTxns.map(async (txn) => {
            const user = await userService.getUserById(txn.userId, token);
            return {
              text: txn.review,
              name: user.UserName || 'Anonymous',
              title: user.Address || 'User',
              rating: txn.rating,
            };
          })
        );

        setReviews(resolvedReviews);
      } catch (error) {
        console.error('Failed to load reviews:', error);
      }
    };

    fetchReviews();
  }, []);

  useEffect(() => {
    if (reviews.length < visibleCount) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [reviews]);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4, width: '100%' }}>
      {reviews.length >= visibleCount && (
        <IconButton onClick={handlePrev} sx={{ color: 'black', mx: 2 }}>
          <ArrowBackIosNewIcon />
        </IconButton>
      )}

      <Box
        sx={{
          display: 'flex',
          gap: 3,
          flexGrow: 1,
          justifyContent: 'center',
          maxWidth: '1000px',
          mx: 'auto',
        }}
      >
        {(reviews.length >= visibleCount ? getVisibleReviews() : reviews).map((review, i) => (
          <Card
            key={i}
            sx={{
              width: 280,
              minHeight: 320,
              bgcolor: 'white',
              borderRadius: 4,
              border: '1px solid black',
              boxShadow: '0 10px 10px rgba(0,0,0,0.3)',
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.5s ease',
            }}
          >
            <Box>
              <FormatQuoteIcon sx={{ fontSize: 30, color: 'black' }} />
              <Typography variant="body2" sx={{ my: 2, color: 'grey.700', lineHeight: 1.6 }}>
                {review.text}
              </Typography>
            </Box>
            <Box>
              <Box sx={{ display: 'flex', gap: 0.5, mb: 1.5 }}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <StarIcon
                    key={idx}
                    sx={{
                      color: idx < review.rating ? 'black' : 'lightgray',
                      fontSize: 18,
                    }}
                  />
                ))}
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', textTransform: 'uppercase', color: 'black' }}>
                {review.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'grey.600' }}>
                {review.title}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {reviews.length >= visibleCount && (
        <IconButton onClick={handleNext} sx={{ color: 'black', mx: 2 }}>
          <ArrowForwardIosIcon />
        </IconButton>
      )}
    </Box>
  );
};

export default ReviewCarousel;
