import { Box, Typography, Button } from '@mui/material';

const AboutUs = () => {
    return(
        <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mb: 6,
        }}
      >

        <Typography
          variant="h6"
          sx={{
            fontWeight: 400,
            mb: 2,
            letterSpacing: '2px',
            lineHeight: 1.6,
            textAlign: 'center',
            color: 'grey',

          }}
        >
          CarVenture is your trusted platform for buying and selling secondhand cars.
          <br />
          We make it easy to browse, test drive, and trade cars all in one place.
          <br />
          <strong>Simple. Secure. Smart.</strong>
        </Typography>

      </Box>
    )
}

export default AboutUs;