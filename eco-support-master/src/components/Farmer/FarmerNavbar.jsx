import * as React from 'react';
import PropTypes from 'prop-types';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ToggleColorMode from '../ToggleColorMode';
import Sitemark from '../SitemarkIcon';
// import {
  // Link,
  //  useLocation
// } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import Tooltip from '@mui/material/Tooltip';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function FarmerNavbar({ mode, toggleColorMode, isMobileApp }) {
  // const location = useLocation();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const [currentSection, setCurrentSection] = React.useState('dashboard');
  const [language, setLanguage] = React.useState();

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value);
  }

  const handleLanguageChangeSubmit = () => {
    localStorage.setItem('selectedLanguage', language);
    window.location.reload();
  }
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const navigateToSection = (sectionId) => {
    setCurrentSection(sectionId);
    navigate(`/farmer/${sectionId}`);
    setOpen(false);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };


  // const handleLogout = () => {
  //   navigate('/signin')
  // }

  return (
    <AppBar
      position="fixed"
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        mt: 2,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          variant="regular"
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
            borderRadius: '999px',
            bgcolor:
              theme.palette.mode === 'light'
                ? 'hsla(220, 60%, 99%, 0.6)'
                : 'hsla(220, 0%, 0%, 0.7)',
            backdropFilter: 'blur(24px)',
            maxHeight: 40,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow:
              theme.palette.mode === 'light'
                ? '0 1px 2px hsla(210, 0%, 0%, 0.05), 0 2px 12px hsla(210, 100%, 80%, 0.5)'
                : '0 1px 2px hsla(210, 0%, 0%, 0.5), 0 2px 12px hsla(210, 100%, 25%, 0.3)',
          })}
        >
          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              alignItems: 'center',
              px: 0,
            }}
          >
            <Sitemark />
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Button
                variant={currentSection === 'dashboard' ? 'contained' : "text"}
                color="info"
                size="small"
                onClick={() => navigateToSection('dashboard')}
              >
                {t('Dashboard')}
              </Button>
              <Button
                variant={currentSection === 'bookings' ? 'contained' : "text"}
                color="info"
                size="small"
                onClick={() => navigateToSection('bookings')}
              >
                {t('Bookings')}
              </Button>

            </Box>
          </Box>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 0.5,
              alignItems: 'center',
            }}
          >
            <ToggleColorMode mode={mode} toggleColorMode={toggleColorMode} />
            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings.map((setting) => (
                  <MenuItem key={setting} onClick={handleCloseUserMenu}>
                    <Typography textAlign="center">{setting}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>

          </Box>
          <Box sx={{ display: { sm: 'flex', md: 'none' } }}>
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
              <Box
                sx={{
                  p: 2,
                  backgroundColor: 'background.default',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <ToggleColorMode mode={mode} toggleColorMode={toggleColorMode} />
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>

                <Divider sx={{ my: 3 }} />
                <MenuItem onClick={() => navigateToSection('dashboard')}>
                  {t('Dashboard')}
                </MenuItem>
                <MenuItem onClick={() => navigateToSection('bookings')}>
                  {t('Bookings')}
                </MenuItem>
                <MenuItem onClick={() => navigateToSection('profile')}>
                  {t('Profile')}
                </MenuItem>
                <MenuItem>
                  {t('Logout')}
                </MenuItem>


                {isMobileApp && <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 4, mb: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-helper-label">{t('Select language')}</InputLabel>
                    <Select
                      labelId="demo-simple-select-helper-label"
                      id="demo-simple-select-helper"
                      value={language}
                      label={t("Select language")}
                      onChange={handleLanguageChange}
                    >
                      <MenuItem value={'en'}>{t('English')}</MenuItem>
                      <MenuItem value={'kn'}>{t('Kannada')}</MenuItem>
                    </Select>
                  </FormControl>
                  <Button variant="contained" color="primary" sx={{ flexShrink: 0, mt: '6px' }} onClick={handleLanguageChangeSubmit}>
                    {t('Change')}
                  </Button>
                </Stack>}

              </Box>
            </Drawer>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

FarmerNavbar.propTypes = {
  mode: PropTypes.oneOf(['dark', 'light']).isRequired,
  toggleColorMode: PropTypes.func.isRequired,
  isMobileApp: PropTypes.oneOf([true, false]).isRequired,
};

export default FarmerNavbar;
