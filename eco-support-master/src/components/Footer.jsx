import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FacebookIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/X';
import SitemarkIcon from './SitemarkIcon';
import { useTranslation } from "react-i18next";
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

function Copyright() {

  return (
    <Typography variant="body2" color="text.secondary" mt={1}>
      {'Copyright © '}
      <Link href="#">eco-support&nbsp;</Link>
      {new Date().getFullYear()}
    </Typography>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  const [language, setLanguage] = useState();

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value);
  }

  const handleLanguageChangeSubmit = () => {
    localStorage.setItem('selectedLanguage', language);
    window.location.reload();
  }


  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: { xs: 4, sm: 8 },
        py: { xs: 8, sm: 10 },
        textAlign: { sm: 'center', md: 'left' },
        
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          width: '100%',
          justifyContent: 'space-between',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            minWidth: { xs: '100%', sm: '60%' },
          }}
        >
          <Box sx={{ width: { xs: '100%', sm: '60%' } }}>
            <SitemarkIcon />
            <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2 }}>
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
              <Button variant="contained" color="primary" sx={{ flexShrink: 0, mt:'6px' }} onClick={handleLanguageChangeSubmit}>
                {t('Change')}
              </Button>
            </Stack>
          </Box>
          <Stack direction="row" spacing={1} useFlexGap>
          </Stack>
        </Box>
        {/* <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Typography variant="body2" fontWeight="medium">
            {t('Product')}
          </Typography>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Farmer')}
          </Link>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Farm Worker')}
          </Link>
          <Link color="text.secondary" variant="body2" href="#">
            {t('How It Works?')}
          </Link>

          <Link color="text.secondary" variant="body2" href="#">
            {t('FAQs')}
          </Link>
        </Box> */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Typography variant="body2" fontWeight="medium">
            {t('Company')}
          </Typography>
          <Link color="text.secondary" variant="body2" href="#">
            {t('About Us')}
          </Link>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Careers')}
          </Link>

        </Box>
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Typography variant="body2" fontWeight="medium">
            {t('Legal')}
          </Typography>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Terms')}
          </Link>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Privacy')}
          </Link>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Contact')}
          </Link>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          pt: { xs: 4, sm: 8 },
          width: '100%',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <div>
          <Link color="text.secondary" variant="body2" href="#">
            {t('Privacy Policy')}
          </Link>
          <Typography display="inline" sx={{ mx: 0.5, opacity: 0.5 }}>
            &nbsp;•&nbsp;
          </Typography>
          <Link color="text.secondary" variant="body2" href="#">
            {t('T&C')}
          </Link>
          <Copyright />
        </div>
        <Stack
          direction="row"
          justifyContent="left"
          spacing={1}
          useFlexGap
          sx={{
            color: 'text.secondary',
          }}
        >
          <IconButton
            color="inherit"
            href="#"
            aria-label="GitHub"
            sx={{ alignSelf: 'center' }}
          >
            <FacebookIcon />
          </IconButton>
          <IconButton
            color="inherit"
            href="#"
            aria-label="X"
            sx={{ alignSelf: 'center' }}
          >
            <TwitterIcon />
          </IconButton>
          <IconButton
            color="inherit"
            href="#"
            aria-label="LinkedIn"
            sx={{ alignSelf: 'center' }}
          >
            <LinkedInIcon />
          </IconButton>
        </Stack>
      </Box>
    </Container>
  );
}
