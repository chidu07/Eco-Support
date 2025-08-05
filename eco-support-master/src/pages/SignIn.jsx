import { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Box, Link, Tab, Tabs, IconButton, Divider } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/X';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import { useNavigate } from 'react-router-dom';
const SignIn = () => {
  const [tabValue, setTabValue] = useState(0);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSignIn = () => {
    navigate('/farmer/dashboard');
  }

  return (
    <Container maxWidth="sm" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <Box sx={{ border: '2px solid #ccc', padding: '20px', borderRadius: '10px', width: '100%', maxWidth: '500px' }}>
        <Typography variant="h2" align="center" gutterBottom>
          {t('Sign in')}
        </Typography>
        <Tabs value={tabValue} onChange={handleTabChange} centered>
          <Tab label={t("Farmer")} />
          <Tab label={t("Farm Worker")} />
        </Tabs>
        <form style={{ width: '100%' }}>
          <TextField
            fullWidth
            id="email"
            label={t("Email")}
            variant="outlined"
            margin="normal"
            required
          />
          <TextField
            fullWidth
            id="password"
            label={t("Password")}
            variant="outlined"
            type="password"
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: '20px' }} onClick={handleSignIn}>
            {t('Sign in')}
          </Button>
          <Typography variant="body2" align="center" mt={2}>
            <Link href="#">{t('Forgot Password?')}</Link>
          </Typography>
          <Typography variant="body2" align="center" mt={2} mb={3}>
            {t(`Don't have an account?`)} <Link component={RouterLink} to="/signup">{t('Sign up')}</Link>
          </Typography>
          <Divider />
          {/* Social sign-up */}
          <Typography variant="body2" align="center" mt={2}>
            {t('Or sign in with')}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <IconButton component={RouterLink} to="/auth/google">
              <GoogleIcon />
            </IconButton>
            <IconButton component={RouterLink} to="/auth/facebook">
              <FacebookIcon />
            </IconButton>
            <IconButton component={RouterLink} to="/auth/twitter">
              <TwitterIcon />
            </IconButton>
          </Box>
        </form>
      </Box>
    </Container>
  );
};

export default SignIn;
