import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import getLPTheme from '../../theme/getLPTheme';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Divider from '@mui/material/Divider'; 
import LanguageSelect from '../../components/LanguageSelect';
import { Capacitor } from "@capacitor/core";

export function PublicLayout() {
  const [mode, setMode] = useState('light');
  const [isMobileApp, setIsMobileApp] = useState(false);
  const LPtheme = createTheme(getLPTheme(mode));

  useEffect(() => {
    const currentPlatform = Capacitor.getPlatform();

    if (currentPlatform === "android" || currentPlatform === "ios") {
      setIsMobileApp(true);
    } else {
      setIsMobileApp(false);
    }
  }, []);


  const toggleColorMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeProvider theme={LPtheme}>
      <LanguageSelect />
      <CssBaseline />
      <Navbar mode={mode} toggleColorMode={toggleColorMode} isMobileApp={isMobileApp} />
      <Outlet />
      <Divider />
      {!isMobileApp && <Footer />}
    </ThemeProvider>
  )
}
