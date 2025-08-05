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
import ToggleColorMode from './ToggleColorMode';
import Sitemark from './SitemarkIcon';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from "react-i18next";

function Navbar({ mode, toggleColorMode, isMobileApp }) {
  const location = useLocation();
  const { t } = useTranslation();

  const [open, setOpen] = React.useState(false);
  const [currentSection, setCurrentSection] = React.useState('home');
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

  const scrollToSection = (sectionId) => {
    setCurrentSection(sectionId);
    const sectionElement = document.getElementById(sectionId);
    const offset = 128;
    if (sectionElement) {
      const targetScroll = sectionElement.offsetTop - offset;
      sectionElement.scrollIntoView({ behavior: 'smooth' });
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
      setOpen(false);
    }
  };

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
            {location.pathname === '/' &&
              <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                <Button
                  variant={currentSection === 'home' ? 'contained' : "text"}
                  color="info"
                  size="small"
                  onClick={() => scrollToSection('home')}
                >
                  {t('Home')}
                </Button>
                <Button
                  variant={currentSection === 'how-it-works' ? 'contained' : "text"}
                  color="info"
                  size="small"
                  onClick={() => scrollToSection('how-it-works')}
                >
                  {t('How it works?')}
                </Button>

                <Button
                  variant={currentSection === 'about-us' ? 'contained' : "text"}
                  color="info"
                  size="small"
                  onClick={() => scrollToSection('about-us')}
                  sx={{ minWidth: 0 }}
                >
                  {t('About Us')}
                </Button>
                <Button
                  variant={currentSection === 'contact-us' ? 'contained' : "text"}
                  color="info"
                  size="small"
                  onClick={() => scrollToSection('contact-us')}
                  sx={{ minWidth: 0 }}
                >
                  {t('Contact Us')}
                </Button>
                <Button
                  variant={currentSection === 'faq' ? 'contained' : "text"}
                  color="info"
                  size="small"
                  onClick={() => scrollToSection('faq')}
                  sx={{ minWidth: 0 }}
                >
                  {t('FAQs')}
                </Button>
              </Box>
            }
          </Box>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 0.5,
              alignItems: 'center',
            }}
          >
            <ToggleColorMode mode={mode} toggleColorMode={toggleColorMode} />
            <Link to="/signin" style={{ textDecoration: 'none', color: 'inherit', width: '100%', display: 'block' }}>
              <Button color="primary" variant={location.pathname === '/signin' ? 'contained' : "text"} size="small">
                {/* <Link to="/signin" underline="none" style={{ textDecoration: 'none', color: 'inherit' }}> */}
                {t('Sign in')}
              </Button>
            </Link>
            <Link to="/signup" style={{ textDecoration: 'none', color: 'inherit', width: '100%', display: 'block' }}>
              <Button color="primary" variant={location.pathname === '/signup' ? 'contained' : "text"} size="small">
                {t('Sign up')}
              </Button>
            </Link>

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
                {location.pathname === '/' &&
                  <>
                    <Divider sx={{ my: 3 }} />
                    <MenuItem onClick={() => scrollToSection('home')}>
                      {t('Home')}
                    </MenuItem>
                    <MenuItem onClick={() => scrollToSection('how-it-works')}>
                      {t('How it works?')}
                    </MenuItem>
                    <MenuItem onClick={() => scrollToSection('about-us')}>
                      {t('About Us')}
                    </MenuItem>
                    <MenuItem onClick={() => scrollToSection('contact-us')}>
                      {t('Contact Us')}
                    </MenuItem>
                    <MenuItem onClick={() => scrollToSection('faq')}>{t('FAQs')}</MenuItem>
                  </>
                }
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
                <MenuItem>
                  <Link to="/signup" style={{ textDecoration: 'none', color: 'inherit', width: '100%', display: 'block' }}>
                    <Button color="primary" variant="contained" fullWidth onClick={() => setOpen(false)}>
                      {t('Sign up')}
                    </Button>
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link to="/signin" style={{ textDecoration: 'none', color: 'inherit', width: '100%', display: 'block' }}>
                    <Button color="primary" variant="outlined" fullWidth onClick={() => setOpen(false)}>
                      {t('Sign in')}
                    </Button>
                  </Link>
                </MenuItem>
              </Box>
            </Drawer>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

Navbar.propTypes = {
  mode: PropTypes.oneOf(['dark', 'light']).isRequired,
  toggleColorMode: PropTypes.func.isRequired,
  isMobileApp: PropTypes.oneOf([true, false]).isRequired,
};

export default Navbar;
