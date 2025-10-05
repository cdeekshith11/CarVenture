import { Box, Typography,Container } from '@mui/material';

const WelcomeCard = () => { 
    return(
        <Container
        maxWidth="md"
        sx={{
          mt: { xs: 6, sm: 8, md: -6 },
          mb: { xs: 4, md: 6 },
          position: 'relative',
          zIndex: 2
        }}
      >
        <Box
          sx={{
            backgroundColor: 'white',
            color: 'black',
            boxShadow: '0px 10px 10px rgba(0,0,0,0.4)',
            borderRadius: '20px',
            p: 4,
            textAlign: 'center',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 12px 15px rgba(0,0,0,0.3)',
            }
          }}
        >

          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, letterSpacing: '3px' }}>
            Welcome to CarVenture
          </Typography>

          <Typography variant="body1" sx={{ letterSpacing: '2px', }}>
            Your trusted platform for buying and selling quality pre-owned cars.
          </Typography>
        </Box>
      </Container>
    )
}

export default WelcomeCard;