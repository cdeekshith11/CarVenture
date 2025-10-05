import React, { useEffect, useState } from 'react';
import {
    Box, Typography, ToggleButtonGroup, ToggleButton,
    Grid, Card, CardContent, CardMedia, Button,
    Stack, Divider, Chip
} from '@mui/material';
import MyCarDetails from './MyCarDetails';

import { fetchCars } from '../../Services/carServices';
import { fetchCarImages } from '../../Services/carImageServices';
import transactionService from '../../Services/transactionService';
import { useSelector } from "react-redux";

import EditCarForm from './EditCarForm';


const MyCars = () => {
    const [filter, setFilter] = useState('available');
    const [cars, setCars] = useState([]);
    const [selectedCar, setSelectedCar] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [soldCarIds, setSoldCarIds] = useState([]);


    const [bookedCarIds, setBookedCarIds] = useState([]);
    const [myListedCarIds, setMyListedCarIds] = useState([]);
    const [myProcessingCarIds, setMyProcessingCarIds] = useState([]);
    const [myRejectedCarIds, setMyRejectedCarIds] = useState([]);


    const [Refresh, setRefresh] = useState(true);

    const userId = useSelector(state => state.auth.userId);
    const token = useSelector(state => state.auth.token);


    const handleFilterChange = (_, newFilter) => {
        if (newFilter) {
            setFilter(newFilter);
            setSelectedCar(null); // Reset on tab change
        }
    };

    const [editingCar, setEditingCar] = useState(null);


    const getFilteredCars = () => {
        return cars.filter(car => {
            const status = car.stockStatus?.toLowerCase();

            if (filter === 'all')
                return myListedCarIds.includes(car.carId) ||
                       myProcessingCarIds.includes(car.carId) ||
                       myRejectedCarIds.includes(car.carId) ||
                       bookedCarIds.includes(car.carId) ||
                       soldCarIds.includes(car.carId);
    

            if (filter === 'available')
                return status === 'available' && myListedCarIds.includes(car.carId);

            if (filter === 'pending')
                return status === 'requested' && myProcessingCarIds.includes(car.carId);

            if (filter === 'rejected')
                return status === 'rejected' && myRejectedCarIds.includes(car.carId);

            if (filter === 'booked')
                return status === 'booked' && bookedCarIds.includes(car.carId);

            if (filter === 'sold')
                return soldCarIds.includes(car.carId);

            return false;
        });
    };

    const getStatusChip = (car) => {
        const status = car.stockStatus?.toLowerCase();

        let label = '';
        let color = '';
        let variant = 'filled';

        if (status === 'available' && myListedCarIds.includes(car.carId)) {
            label = 'Approved';
            color = 'success';
        } else if (status === 'requested' && myProcessingCarIds.includes(car.carId)) {
            label = 'Pending';
            color = 'warning';
        } else if (status === 'rejected' && myRejectedCarIds.includes(car.carId)) {
            label = 'Rejected';
            color = 'error';
        } else if (status === 'booked' && bookedCarIds.includes(car.carId)) {
            label = 'Booked';
            color = 'info';
        } else if (soldCarIds.includes(car.carId)) {
            label = 'Sold';
            color = 'success';
        }

        return <Chip label={label} color={color} variant={variant} />;
    };

    const fetchData = async () => {
        try {
            const carsData = await fetchCars();
            const enriched = await Promise.all(
                carsData.map(async (car) => {
                    const imageData = await fetchCarImages(car.carId);
                    return {
                        ...car,
                        images: imageData,
                        imageUrl: imageData.length > 0
                            ? imageData[0].imageUrl
                            : 'https://via.placeholder.com/300x160?text=No+Image'
                    };
                })
            );
            setCars(enriched);

            if (userId && token) {
                const transactions = await transactionService.getTransactionsByUserId(userId, token);

                const soldIds = transactions
                    .filter(t => t.transactionType === "sell" && t.transactionStatus === "Success")
                    .map(t => t.carId);

                const bookedIds = transactions
                    .filter(t => t.transactionType === "buy" && t.transactionStatus === "Success")
                    .map(t => t.carId);

                const listed = transactions
                    .filter(t => t.transactionType === "sell" && t.transactionStatus === "listed")
                    .map(t => t.carId);

                const processing = transactions
                    .filter(t => t.transactionType === "sell" && t.transactionStatus === "processing")
                    .map(t => t.carId);

                const rejected = transactions
                    .filter(t => t.transactionType === "sell" && t.transactionStatus === "fail")
                    .map(t => t.carId);

                setSoldCarIds(soldIds);
                setBookedCarIds(bookedIds);
                setMyListedCarIds(listed);
                setMyProcessingCarIds(processing);
                setMyRejectedCarIds(rejected);
            }

        } catch (err) {
            console.error('Error fetching cars or transactions:', err);
        }
    };



    useEffect(() => {
        if (Refresh) {
            fetchData();
            setRefresh(false);
        }
    }, [Refresh]);

    const handleCardClick = (car) => {
        setSelectedCar(car);
        setSelectedImage(car.imageUrl);
    };

    const handleBack = () => {
        setSelectedCar(null);
        setSelectedImage(null);
    };

    const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();

    if (editingCar) {
        return (
          <EditCarForm
            carToEdit={editingCar}
            onBack={() => setEditingCar(null)}
            onUpdateSuccess={() => {
                setEditingCar(null);
                setSelectedCar(null);
                setSelectedImage(null);
                setRefresh(true);// refetch cars
            }}
          />
        );
      }
      
      if (selectedCar) {
        return (
          <MyCarDetails
            car={selectedCar}
            onBack={handleBack}
            filter={filter}
            setEditingCar={setEditingCar}
            onDeleteSuccess={() => {
                // Re-fetch cars or filter out deleted car
                setSelectedCar(null); // hide the details view
                fetchCars();
             } }
             setRefresh={setRefresh}
          />
        );
      }
      


    return (
        <Box p={4}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Typography variant="h4" fontWeight={600}>
                    My Cars
                </Typography>
                <Box display="flex" alignItems="center" gap={2}>
                    <Typography variant="body1" fontWeight={500}>
                        Filter by status:
                    </Typography>
                    <Box
                        sx={{
                            border: '1px solid lightgray',
                            borderRadius: 2,
                            backgroundColor: 'white',
                            px: 2,
                            py: 1,
                        }}
                    >
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            style={{
                                border: 'none',
                                outline: 'none',
                                backgroundColor: 'transparent',
                                fontSize: '1rem',
                                width: '100%',
                                cursor: 'pointer',
                            }}
                        >
                            <option value="all">All</option>
                            <option value="available">Approved</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Rejected</option>
                            <option value="booked">Booked</option>
                            <option value="sold">Sold</option>
                        </select>
                    </Box>
                </Box>
            </Box>

            {getFilteredCars().length === 0 ? (
                <Box textAlign="center" width="100%" mt={20} height={"60vh"}>
                    <Typography variant="h6" color="text.secondary">
                        No Cars to display
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={4}>
                    {getFilteredCars().map(car => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={car.carId}>
                            <Card
                                sx={{ maxWidth: 300, borderRadius: 3, boxShadow: 4, cursor: 'pointer' }}
                                onClick={() => handleCardClick(car)}
                            >
                                <CardMedia
                                    component="img"
                                    height="160"
                                    image={car.imageUrl}
                                    alt={car.carName}
                                />
                                <CardContent>
                                    <Typography variant="subtitle1" fontWeight={600}>{car.carName}</Typography>
                                    <Typography color="text.secondary" fontSize="0.9rem">
                                        {car.totalDistanceDriven.toLocaleString('en-IN')}km • {car.fuelType} • {car.transmission} • {car.location}
                                    </Typography>
                                    <Box sx={{ mt: 1.2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography fontWeight={600} color="#5e17eb">
                                            ₹{car.expectedPrice.toLocaleString('en-IN')}
                                        </Typography>
                                        {getStatusChip(car)}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );

};

export default MyCars;
