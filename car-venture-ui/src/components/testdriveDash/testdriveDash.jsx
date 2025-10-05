import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Stack,
  Divider,
  Paper
} from '@mui/material';

import ChangeDateDialog from './ChangeDateForm';
import CancelDialog from './DeleteTestDrive';
import PaymentGateway from '../UserDashboard/paymentGateway';
import ReviewForm from './ReviewCar';

import { useSelector } from 'react-redux';
import { getTestDrivesByUserId } from '../../Services/testdriveServices';
import { getFrontImageByCarId } from '../../Services/testdriveServices';
import { getCarById } from '../../Services/testdriveServices';

const TestdriveDashboard = () => {
  const [testdrives, setTestdrives] = useState([]);
  const [filter, setFilter] = useState('upcoming');
  const [showFormForCar, setShowFormForCar] = useState(null);
  const [showCancelDialogForCar, setShowCancelDialogForCar] = useState(null);
  const [buyCar, setBuyCar] = useState(null);
  const [reviewCar, setReviewCar] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const userId = useSelector((state) => state.auth.userId);

  const [isLoading, setIsLoading] = useState(false);
  //
  const refreshTestDrives = async () => {
    setIsLoading(true);
    try {
      const data = await getTestDrivesByUserId(userId);
      if (!data) {
        setTestdrives([]); // Set empty array if no data
        return;
      }
      // Rest of your enrichment logic...
    } catch (error) {
      console.error('Failed to refresh:', error);
      setTestdrives([]); // Set empty array on error
    }
    finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTestDrivesByUserId(userId);

        const enrichedData = await Promise.all(
          data
            .filter(item => item.status !== 'sold')
            .map(async (item) => {
              let imageUrl = '';
              let carName = '';
              let carPrice = '';

              try {
                imageUrl = await getFrontImageByCarId(item.carId);
              } catch {
                imageUrl = 'https://via.placeholder.com/300x160?text=No+Image';
              }

              try {
                const carData = await getCarById(item.carId);
                carName = carData.carName || `Car ${item.carId}`;
                // carPrice = carData.price ? `₹ ${carData.price.toLocaleString()}` : 'N/A';
                carPrice = carData.expectedPrice ? carData.expectedPrice : null;

              } catch {
                carName = `Car ${item.carId}`;
                carPrice = 'N/A';
              }

              return {
                id: item.testDriveId,
                carId: item.carId,
                model: carName,
                price: carPrice,
                image: imageUrl,
                status:
                  item.status === 'completed'
                    ? 'Completed'
                    : 'Booked',
                timeslot: item.timeSlot,
                originalDate: item.testDriveDate,
                originalSlot: item.timeSlot,
                isCompleted: item.status === 'completed',
                isPaid: item.isPaid ?? false
              };
            })
        );

        setTestdrives(enrichedData);
      } catch (error) {
        console.error('Failed to fetch test drives:', error);
      }
      finally {
        setRefresh(false);
      }
    };

    if (userId || refresh) fetchData();
  }, [userId, refresh]);

  const handleFilterChange = (_, newFilter) => {
    if (newFilter !== null) setFilter(newFilter);
  };


  //getcarbyid

  const handleBookNow = async (testDrive) => {
    try {
      const carId = testDrive.carId;
      const carDetails = await getCarById(carId); // get full car info
      setBuyCar(carDetails);

    } catch (err) {
      console.error("Failed to fetch car details:", err);
    }
  };

  const filteredData = testdrives
    .filter(td => td)
    .filter((td) => {
      if (filter === 'upcoming') {
        return !td.isCompleted && td.status.toLowerCase().includes("booked");
      }
      return td.isCompleted;
    });

  return (
    <Box p={4}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight={600}>
          My Test Drive Dashboard
        </Typography>
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilterChange}
          color="primary"
          sx={{
            gap: 1,
            '& .MuiToggleButton-root': {
              borderRadius: 4,
              px: 3,
              py: 1,
              textTransform: 'none',
              backgroundColor: 'white',
              color: 'black',
              border: '1px solid lightgray'
            },
            '& .Mui-selected': {
              backgroundColor: 'orange',
              color: 'white',
              border: '1px solid orange'
            }
          }}
        >
          <ToggleButton value="upcoming">Upcoming</ToggleButton>
          <ToggleButton value="completed">Completed</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      {filteredData.length === 0 ? (
        <Box display="flex" flexDirection="column" alignItems="center" mt={4} height={'100vh'}>
          <Typography variant="h6" mt={4} color="text.secondary">
            {filter === 'upcoming' ? 'No Upcoming Test Drives' : 'No Test Drives Completed'}
          </Typography>
        </Box>
      ) : (

        <Grid container spacing={4} justifyContent="center">

          {filteredData.map((car) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={car.id}>
              <Card
                sx={{
                  maxWidth: 260,
                  height: 410,
                  borderRadius: 3,
                  boxShadow: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  mx: 'auto'
                }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={car.image}
                  alt={car.model}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight={600}>
                    {car.model}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Price: ₹{car.price.toLocaleString('en-IN')}
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.primary">
                    Status: {car.status}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Date: {car.originalDate.toString().split('T')[0]}
                  </Typography>
                  {!car.isCompleted && car.timeslot && (
                    <Typography variant="body2" color="text.secondary">
                      Time Slot: {car.timeslot}
                    </Typography>

                  )}
                </CardContent>

                <Stack direction="row" spacing={2} sx={{ px: 2, pb: 2 }}>
                  {filter === 'upcoming' ? (
                    <>
                      <Button
                        variant="contained"
                        color="warning"
                        fullWidth
                        size="small"
                        onClick={() => setShowFormForCar(car)}
                      >
                        Change Date
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        fullWidth
                        size="small"
                        onClick={() => setShowCancelDialogForCar(car)}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <>

                      {!car.isPaid && (
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          fullWidth
                          onClick={() => handleBookNow(car)}
                        >
                          Book Now
                        </Button>
                      )}
                      {car.isPaid && (
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          fullWidth
                          disabled
                        >
                          Booked
                        </Button>
                      )}
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        fullWidth
                        onClick={() => setReviewCar(car)}
                      >
                        Feedback
                      </Button>
                    </>
                  )}
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}


      {showFormForCar && (
        <ChangeDateDialog
          open={!!showFormForCar}
          selectedCar={showFormForCar}
          onClose={() => setShowFormForCar(null)}
          setRefresh={setRefresh}
          onSubmit={refreshTestDrives}
        />
      )}


      {showCancelDialogForCar && (
        <CancelDialog
          open={!!showCancelDialogForCar}
          car={showCancelDialogForCar}
          onClose={() => setShowCancelDialogForCar(null)}
          setRefresh={setRefresh}
          onConfirm={refreshTestDrives}
        />
      )}

      {buyCar && (


        <PaymentGateway
          open={!!buyCar}
          car={buyCar}
          amount={buyCar?.expectedPrice}
          onClose={() => {
            setBuyCar(null);
            refreshTestDrives();
          }}
          onSuccess={() => {
            setBuyCar(null);
            refreshTestDrives();
          }}
          setRefresh={setRefresh}
        />

      )}

      {reviewCar && (
        <ReviewForm
          open={!!reviewCar}
          car={reviewCar}
          onClose={() => setReviewCar(null)}
          onSubmit={() => setReviewCar(null)}
        />
      )}
    </Box>
  );
};

export default TestdriveDashboard;