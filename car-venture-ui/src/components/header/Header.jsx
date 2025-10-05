import * as React from 'react';
import {
  AppBar, Box, Toolbar, IconButton, Typography, Menu,
  Container, Button, MenuItem, useTheme, useMediaQuery
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import logoImg from '/src/assets/logo_img.png';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';

import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../appstate/appslicer/authSlice';
import UserAvatarMenu from './UserAvatarMenu';

const guestPages = ['Home', 'AboutUs', 'Reviews', 'ContactUs'];
const dashboardPages = ['Buy Cars', 'Sell Cars', 'Test Drive'];
const AdmindashboardPages = ['Dashboard', 'Test Drive'];

const guestRoutes = {
  Home: '/',
  AboutUs: '/',
  Reviews: '/',
  ContactUs: '/',
};

const dashboardRoutes = {
  'Buy Cars': '/userdashboard',
  'Sell Cars': '/sell',
  'Test Drive': '/testdrive',
};

const AdmindashboardRoutes = {
  Dashboard: '/admindashboard',
  'Test Drive': '/admintestdrives',
};

function Header() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const isAdmin = useSelector((state) => state.auth.role === 'Admin');
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const isHome = location.pathname === '/';

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const pages = isAuthenticated
    ? isAdmin
      ? AdmindashboardPages
      : dashboardPages
    : guestPages;

  const routes = isAuthenticated
    ? isAdmin
      ? AdmindashboardRoutes
      : dashboardRoutes
    : guestRoutes;

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleLoginClick = () => navigate('/login');
  const handleRegistrationClick = () => navigate('/registration');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(10px)',
        color: 'black',
        borderBottom: '2px solid #ddd',
        zIndex: 1300,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          {/* Logo */}
          <Box
            component="img"
            src={logoImg}
            alt="Logo"
            sx={{
              height: 60,
              width: 110,
              cursor: 'pointer',
              mr: 3,
            }}
            onClick={() => navigate('/')}
          />

          {/* Mobile menu */}
          {isMobile ? (
            <>
              <IconButton onClick={handleOpenNavMenu} color="inherit">
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              >
                {pages.map((page) => (
                  <MenuItem
                    key={page}
                    onClick={() => {
                      handleCloseNavMenu();
                      navigate(routes[page]);
                    }}
                  >
                    <Typography>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </>
          ) : (
            // Desktop nav links
            <Box sx={{ display: 'flex', flexGrow: 1 }}>
              {pages.map((page) => {
                const route = routes[page];
                const isSection = ['Home','AboutUs', 'Reviews', 'ContactUs'].includes(page);
                const sectionName =
                page === 'Home' ? 'home' :
                  page === 'AboutUs' ? 'about' :
                    page === 'Reviews' ? 'reviews' :
                      page === 'ContactUs' ? 'contact' : undefined;

                return isSection && isHome ? (
                  <ScrollLink
                    key={page}
                    to={sectionName}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    spy={true}
                    activeClass="active-link"
                    style={{
                      marginRight: '25px',
                      padding: '8px 16px',
                      cursor: 'pointer',
                      borderRadius: '30px',
                      textDecoration: 'none',
                      color: 'black',
                      fontWeight: 500,
                      transition: 'all 0.3s ease',
                    }}
                    className="nav-link"
                  >
                    {page.replace(/([A-Z])/g, ' $1').trim()}
                  </ScrollLink>
                ) : (
                  <NavLink
                    key={page}
                    to={route}
                    onClick={handleCloseNavMenu}
                    style={({ isActive }) => ({
                      textDecoration: 'none',
                      color: 'black',
                      marginRight: '25px',
                      padding: '8px 16px',
                      fontWeight: isActive ? 'bold' : 500,
                      borderRadius: '30px',
                      backgroundColor: isActive ? '#f0f0f0' : 'transparent',
                      transition: 'all 0.3s ease',
                    })}
                  >
                    {page}
                  </NavLink>
                );
              })}
            </Box>
          )}

          {/* Auth buttons or avatar */}
          {!isAuthenticated ? (
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={handleLoginClick}
                sx={{
                  borderRadius: '30px',
                  borderColor: 'black',
                  color: 'black',
                  px: 3,
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#000',
                    color: '#fff',
                  },
                }}
              >
                Log In
              </Button>
              <Button
                variant="contained"
                onClick={handleRegistrationClick}
                sx={{
                  borderRadius: '30px',
                  backgroundColor: 'black',
                  color: 'white',
                  px: 3,
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#333',
                  },
                }}
              >
                Sign Up
              </Button>
            </Box>
          ) : (
            <UserAvatarMenu />
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
