import React from 'react';
import {Box,Grid,Typography,TextField,Button,Stack,Divider,IconButton} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faWhatsapp,faInstagram,faGoogle} from '@fortawesome/free-brands-svg-icons';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleNavigate = (section) => {
    navigate('/', { state: { scrollTo: section } });
  };

  return (
    <Box
      component="footer"
      id="Contact"
      sx={{
        backgroundColor: '#0d0d0d',
        color: '#fff',
        py: 4,
        px: { xs: 2, md: 6 },
      }}
    >
      <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
        <Grid container spacing={4} justifyContent="space-between">
          {/* Column 1: Logo & Description */}
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Car Venture
            </Typography>
            <Typography variant="body2">
              *Caution: Beware of fake Promotions or Offers.
            </Typography>
          </Grid>

          {/* Column 2: Company Links */}
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h6" gutterBottom>
              Company
            </Typography>
            <Stack spacing={1}>
              <Button variant="text" onClick={() => handleNavigate('Header')} sx={{ color: '#ccc', textTransform: 'none' }}>
                Home
              </Button>
              <Button variant="text" onClick={() => handleNavigate('about')} sx={{ color: '#ccc', textTransform: 'none' }}>
                About us
              </Button>
              <Button variant="text" onClick={() => handleNavigate('reviews')} sx={{ color: '#ccc', textTransform: 'none' }}>
                Reviews
              </Button>
              <Button variant="text" onClick={() => handleNavigate('contact')} sx={{ color: '#ccc', textTransform: 'none' }}>
                Contact us
              </Button>
            </Stack>
          </Grid>

          {/* Column 3: Subscribe & Socials */}
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h6" gutterBottom>
              Subscribe to our membership
            </Typography>
            <Typography variant="body2" gutterBottom>
              Best Offers on Car Services.
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              sx={{
                mt: 1,
                mb: 2,
                justifyContent: { xs: 'center', md: 'flex-start' },
                alignItems: 'center',
              }}
            >
              <TextField
                variant="filled"
                placeholder="Enter your email"
                size="small"
                sx={{
                  bgcolor: '#fff',
                  borderRadius: 1,
                  width: { xs: '100%', sm: 'auto' },
                }}
              />
              <Button
                variant="contained"
                color="primary"
                sx={{ mt: { xs: 1, sm: 0 } }}
              >
                Subscribe
              </Button>
            </Stack>

            <Typography variant="h6" gutterBottom>
              Connect with us
            </Typography>
            <Stack
              direction="row"
              spacing={2}
              justifyContent={{ xs: 'center', md: 'flex-start' }}
            >
              <IconButton
                component="a"
                href="https://wa.me/919999999999"
                target="_blank"
                sx={{ color: '#25D366' }}
              >
                <FontAwesomeIcon icon={faWhatsapp} size="lg" />
              </IconButton>
              <IconButton
                component="a"
                href="mailto:yourmail@gmail.com"
                target="_blank"
                sx={{ color: '#EA4335' }}
              >
                <FontAwesomeIcon icon={faGoogle} size="lg" />
              </IconButton>
              <IconButton
                component="a"
                href="https://instagram.com/yourprofile"
                target="_blank"
                sx={{ color: '#E4405F' }}
              >
                <FontAwesomeIcon icon={faInstagram} size="lg" />
              </IconButton>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, backgroundColor: '#444' }} />
        <Typography variant="body2" align="center">
          © 2025 Car Venture. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
