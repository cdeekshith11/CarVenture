import LooksOneOutlinedIcon from '@mui/icons-material/LooksOneOutlined';
import LooksTwoOutlinedIcon from '@mui/icons-material/LooksTwoOutlined';
import Looks3OutlinedIcon from '@mui/icons-material/Looks3Outlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';


const stepIcons = [<LooksOneOutlinedIcon color="black" />, <LooksTwoOutlinedIcon color="black" />, <Looks3OutlinedIcon color="black" />];


const InstructionCards = () => {

    const navigate = useNavigate();


    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 4,
                mt: 4,
            }}
        >
            {/* Buy a Car Card */}
            <Box
                sx={{
                    backgroundColor: 'white',
                    color: 'black',
                    boxShadow: '0px 10px 30px rgba(0,0,0,0.2)',
                    borderRadius: '20px',
                    p: 4,
                    mx: '40px',
                    textAlign: 'center',
                    width: 400,

                    border: '2px solid black',

                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                    },
                }}
            >
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, letterSpacing: '2px' }}>
                    Buy a Car
                </Typography>

                {[
                    'Find your perfect car',
                    'Book a test drive for the car you like.',
                    'Love it? Make the purchase!',
                ].map((step, index) => (
                    <Box
                        key={index}
                        sx={{
                            backgroundColor: '#f1f1f1',
                            borderRadius: '12px',
                            px: 5,
                            py: 1.5,
                            mb: 3,
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            color: '#333',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            transition: 'transform 0.9s ease',
                            '&:hover': {
                                transform: 'translateX(15px)',
                            },
                        }}
                    >
                        {stepIcons[index]}
                        {step}
                    </Box>
                ))}
                <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
                    <Button
                        variant="outlined"
                        onClick={() => navigate('userdashboard')}
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                            color: 'black',
                            borderColor: 'black',
                            borderRadius: '10px',
                            width: '150px',
                            height: '40px',
                            '&:hover': {
                                backgroundColor: 'black',
                                color: 'white',
                                borderColor: 'black',
                            },
                            transition: 'all 0.3s ease-in-out',
                        }}
                    >
                        <Typography sx={{ letterSpacing: '5px' }}>Buy</Typography>

                    </Button>
                </Box>
            </Box>

            {/* Sell a Car Card */}
            <Box
                sx={{
                    backgroundColor: 'white',
                    color: 'black',
                    boxShadow: '0px 10px 30px rgba(0,0,0,0.2)',
                    borderRadius: '20px',
                    p: 4,
                    mx: '40px',
                    textAlign: 'center',
                    width: 400,

                    border: '2px solid black',

                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                    },
                }}
            >
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, letterSpacing: '2px' }}>
                    Sell a Car
                </Typography>

                {[
                    'Submit your car details',
                    'Get the best price',
                    'Like the offer? Seal the deal',
                ].map((step, index) => (
                    <Box
                        key={index}
                        sx={{
                            backgroundColor: '#f1f1f1',
                            borderRadius: '12px',
                            px: 5,
                            py: 1.5,
                            mb: 3,
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            color: '#333',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            transition: 'transform 0.9s ease',
                            '&:hover': {
                                transform: 'translateX(15px)',
                            },
                        }}
                    >
                        {stepIcons[index]}
                        {step}
                    </Box>
                ))}
                <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
                    <Button
                        variant="outlined"
                        onClick={() => navigate('sell')}
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                            color: 'black',
                            borderColor: 'black',
                            borderRadius: '10px',
                            width: '150px',
                            height: '40px',
                            '&:hover': {
                                backgroundColor: 'black',
                                color: 'white',
                                borderColor: 'black',
                            },
                            transition: 'all 0.3s ease-in-out',
                        }}
                    >
                        <Typography sx={{ letterSpacing: '5px' }}>Sell</Typography>

                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default InstructionCards;