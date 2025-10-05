import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Divider
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CarCarousel from './CarCarousel';
import ReviewCarousel from './ReviewCarousel';
import BenefitCards from './BenefitCards';
import InstructionCards from './InstructionCrads';
import AboutUs from './AboutUs';
import WelcomeCard from './WelcomeCard';
import { useNavigate, useLocation } from 'react-router-dom'; //  Added useLocation
import { Element, scroller } from 'react-scroll'; //  Added scroller for smooth scroll

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation(); //  Added

  //  Scroll logic added: scrolls to section passed via navigation state
  useEffect(() => {
    if (location.state?.scrollTo) {
      scroller.scrollTo(location.state.scrollTo, {
        duration: 800,
        delay: 0,
        smooth: 'easeInOutQuart',
        offset: -100, // adjust for header height if needed
      });
    }
  }, [location.state]);

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '100vh',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        <Element name="home">
        <Box
          sx={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url('/src/assets/header_img.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.7)',
            zIndex: 0,
          }}
        />
      
        </Element>
        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            px: { xs: 3, md: 8, lg: 16 },
            py: 8,
            zIndex: 1,
          }}
        >
          <Element name="Header" /> {/*  Added scroll anchor */}
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 600,
              maxWidth: 700,
              mb: 6,
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '5rem' },
              fontFamily: 'fantasy',
              mx: 'auto',
            }}
          >
            Explore Cars that fit your dreams
          </Typography>

          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate('/userdashboard')}
              sx={{
                color: 'white',
                borderColor: 'white',
                borderRadius: '10px',
                width: '250px',
                height: '60px',
                '&:hover': {
                  backgroundColor: 'white',
                  color: 'black',
                  borderColor: 'white',
                  scale: 1.05,
                },
                transition: 'all 0.3s ease-in-out',
              }}
            >
              <Typography sx={{ letterSpacing: '5px' }}>Explore Cars</Typography>
            </Button>
          </Box>
        </Container>
      </Box>

      <WelcomeCard />

      <Container>
        <Divider sx={dividerStyles}>Drive your choice</Divider>
        <CarCarousel />
      </Container>

      <Container>
        <Divider sx={dividerStyles}>Why use CarVenture?</Divider>
        <BenefitCards />
      </Container>

      <Container>
        <Divider sx={dividerStyles}>How CarVenture Works</Divider>
        <InstructionCards />
      </Container>

      {/* Reviews Section scroll */}
      <Element name="reviews">
        <Container>
          <Divider sx={dividerStyles}>Reviews</Divider>
          <ReviewCarousel />
        </Container>
      </Element>

      {/* About Section scroll */}
      <Element name="about">
        <Container>
          <Divider sx={{ ...dividerStyles, letterSpacing: '8px' }}>About Us</Divider>
          <AboutUs />
        </Container>
      </Element>

      {/* Contact Section scroll */}
      <Element name="contact">
        <Box sx={{ height: '1px' }} /> {/* Anchor only */}
      </Element>
    </>
  );
};

const dividerStyles = {
  mt: 6,
  mb: 6,
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: 'black',
  letterSpacing: '10px',
  transition: 'transform 0.9s ease',
  '&:hover': {
    transform: 'scale(1.1)',
  },
  '&::before, &::after': {
    borderColor: 'gray',
    borderWidth: '2px',
  },
};

export default Home;
