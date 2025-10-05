import { Card, CardContent, CardMedia } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DriveEtaIcon from '@mui/icons-material/DriveEta';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser'
import DoneAllOutlinedIcon from '@mui/icons-material/DoneAllOutlined';
import { Box, Typography, Container } from '@mui/material';

const BenefitCards = () => {
    return (
        <>
            <Container sx={{ mt: 2 }}>
                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 4,
                        justifyContent: 'center',
                    }}
                >
                    {[
                        {
                            icon: <DoneAllOutlinedIcon sx={{ fontSize: 24, color: 'black', mr: 1 }} />,
                            title: 'Everything in One Place',
                            description: 'Register, buy, or sell cars—all from one place with ease.',
                            image: 'https://di-uploads-pod32.dealerinspire.com/bramanhondamiami/uploads/2022/03/Car-Dealership-18.jpg',
                        },
                        {
                            icon: <SearchIcon sx={{ fontSize: 24, color: 'black', mr: 1 }} />,
                            title: 'Search Cars',
                            description: 'Filter by brand, model, and price to find your perfect match.',
                            image: 'https://www.copilotsearch.com/uploads/istock-1044328018.jpg',
                        },
                        {
                            icon: <DriveEtaIcon sx={{ fontSize: 24, color: 'black', mr: 1 }} />,
                            title: 'Test Drive Booking',
                            description: 'Schedule test drives online at your convenience.',
                            image: 'https://www.jspkia.com/images/cpo-sell.jpg',
                        },
                        {
                            icon: <VerifiedUserIcon sx={{ fontSize: 24, color: 'black', mr: 1 }} />,
                            title: 'Verified Listings',
                            description: 'Trustworthy sellers and detailed car info for peace of mind.',
                            image: 'https://static.vecteezy.com/system/resources/previews/007/761/534/non_2x/closeup-new-luxury-compact-car-parked-in-modern-showroom-for-sale-car-dealership-office-car-retail-shop-electric-car-technology-and-business-concept-free-photo.jpg',
                        },
                    ].map((feature, index) => (
                        <Box
                            key={index}
                            sx={{
                                flex: '1 1 250px',
                                maxWidth: '300px',
                            }}
                        >
                            <Card
                                sx={{
                                    borderRadius: '20px',
                                    boxShadow: '0 8px 4px rgba(0,0,0,0.1)',
                                    height: '100%',
                                    overflow: 'hidden',
                                    transition: '0.8s',
                                    '&:hover': {
                                        transform: 'translateY(-20px)',
                                        boxShadow: '0 12px 10px rgba(0,0,0,0.2)',
                                        border: '2px solid black',
                                    },
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="160"
                                    image={feature.image}
                                    alt={feature.title}
                                />
                                <CardContent>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        {feature.icon}
                                        <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: '2px' }}>
                                            {feature.title}
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" color="text.secondary">
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Box>
                    ))}
                </Box>
            </Container>
        </>
    );
}

export default BenefitCards;