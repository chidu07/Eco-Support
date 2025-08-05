import { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Box, Link, Tab, Tabs, FormControlLabel, Checkbox, IconButton, Divider } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/X';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from "react-i18next";

const SignUp = () => {
  const [tabValue, setTabValue] = useState(0);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const { t } = useTranslation();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCheckboxChange = (event) => {
    setAcceptTerms(event.target.checked);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Add your sign-up form submission logic here
  };

  return (
    <Container maxWidth="sm" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '130vh' }}>
      <Box sx={{ border: '2px solid #ccc', padding: '20px', borderRadius: '10px', width: '100%', maxWidth: '500px' }}>
        <Typography variant="h2" align="center" gutterBottom>
          {t('Sign up')}
        </Typography>
        <Tabs value={tabValue} onChange={handleTabChange} centered>
          <Tab label={t("Farmer")} />
          <Tab label={t("Farm Worker")} />
        </Tabs>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <TextField
            fullWidth
            id="name"
            label={t("Name")}
            variant="outlined"
            margin="normal"
            required
          />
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
            id="phone"
            label={t("Phone Number")}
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
          <TextField
            fullWidth
            id="confirmPassword"
            label={t("Confirm Password")}
            variant="outlined"
            type="password"
            margin="normal"
            required
          />
          <FormControlLabel
            control={<Checkbox checked={acceptTerms} onChange={handleCheckboxChange} />}
            label={
              <>
                {t(' I accept the')} <Link href="/terms" target="_blank">{t('terms and conditions')}</Link> {t('and')} <Link href="/privacy" target="_blank">{t('privacy policy')}</Link>.
              </>
            }
          />
          <Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: '20px' }} disabled={!acceptTerms}>
            {t('Sign up')}
          </Button>
          <Typography variant="body2" align="center" mt={2} mb={3}>
            {t('Already have an account?')} <Link component={RouterLink} to="/signin">{t('Sign in')}</Link>
          </Typography>
          <Divider />
          {/* Social sign-up */}
          <Typography variant="body2" align="center" mt={2}>
            {t('Or sign up with')}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <IconButton>
              <GoogleIcon />
            </IconButton>
            <IconButton>
              <FacebookIcon />
            </IconButton>
            <IconButton>
              <TwitterIcon />
            </IconButton>
          </Box>
        </form>
      </Box>
    </Container>
  );
};

export default SignUp;
