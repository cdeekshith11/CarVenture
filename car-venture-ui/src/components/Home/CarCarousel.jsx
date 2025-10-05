import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, IconButton, CardMedia,
} from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// Sample car data with images
const cars = [
  { name: 'Tesla Model S', image: 'https://images.unsplash.com/photo-1617704548623-340376564e68?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRlc2xhJTIwbW9kZWwlMjBzfGVufDB8fDB8fHww' },
  { name: 'Audi R8', image: 'https://images.unsplash.com/photo-1536150794560-43f988aec18e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YXVkaSUyMHI4fGVufDB8fDB8fHww' },
  { name: 'BMW M4', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Qk1XJTIwTTR8ZW58MHx8MHx8fDA%3D' },
  { name: 'Ford Mustang', image: 'https://images.unsplash.com/photo-1690235709293-6de0ba349eab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Rm9yZCUyME11c3Rhbmd8ZW58MHx8MHx8fDA%3D' },
  { name: 'Lamborghini Huracan', image: 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fExhbWJvcmdoaW5pfGVufDB8fDB8fHww' },
  { name: 'Porsche 911', image: 'https://images.unsplash.com/photo-1634673970798-a15ae56f6c65?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UG9yc2NoZSUyMDkxMXxlbnwwfHwwfHx8MA%3D%3D' },
  { name: 'Mercedes AMG GT', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fE1lcmNlZGVzJTIwQU1HJTIwR1R8ZW58MHx8MHx8fDA%3D' },
  { name: 'Chevrolet Camaro', image: 'https://images.unsplash.com/photo-1588911627153-1a980838ccd3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fENoZXZyb2xldCUyMENhbWFyb3xlbnwwfHwwfHx8MA%3D%3D' },
];

const CarCarousel = () => {
  const [index, setIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + cars.length) % cars.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % cars.length);
  };

  const getVisibleCars = () => {
    return Array.from({ length: visibleCount }, (_, i) => {
      return cars[(index + i) % cars.length];
    });
  };

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
        width: '100%',
      }}
    >
      <IconButton onClick={handlePrev} sx={{ color: 'black', mx: 2 }}>
        <ArrowBackIosNewIcon />
      </IconButton>

      <Box
        sx={{
          display: 'flex',
          gap: 3,
          flexGrow: 1,
          justifyContent: 'center',
          maxWidth: '1200px',
          mx: 'auto',
        }}
      >
        {getVisibleCars().map((car, i) => (
          <Card
            key={i}
            sx={{
              width: 300,
              height: 250,
              borderRadius: 4,
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
            }}
          >
            <CardMedia
              component="img"
              height="160"
              image={car.image}
              alt={car.name}
              sx={{ objectFit: 'cover' }}
            />
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" fontWeight="bold">
                {car.name}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <IconButton onClick={handleNext} sx={{ color: 'black', mx: 2 }}>
        <ArrowForwardIosIcon />
      </IconButton>
    </Box>
  );
};

export default CarCarousel;
