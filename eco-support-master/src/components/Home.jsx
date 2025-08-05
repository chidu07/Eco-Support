/* eslint-disable react/no-unescaped-entities */
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
// import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import backgroundImage from '../assets/landing/background.png'
import { styled } from '@mui/material/styles';
import { useTranslation } from "react-i18next";
import { Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


const StyledBox = styled('div')(({ theme }) => ({
  alignSelf: 'center',
  width: '100%',
  height: 400,
  marginTop: theme.spacing(8),
  borderRadius: theme.shape.borderRadius,
  boxShadow:
    theme.palette.mode === 'light'
      ? '0 0 12px 8px hsla(220, 25%, 80%, 0.2)'
      : '0 0 24px 12px hsla(210, 100%, 25%, 0.2)',
  outline: '1px solid',
  backgroundImage: `url(${theme.palette.mode === 'light'
    ? backgroundImage
    : backgroundImage
    })`,
  backgroundSize: 'cover',
  outlineColor:
    theme.palette.mode === 'light'
      ? 'hsla(220, 25%, 80%, 0.5)'
      : 'hsla(210, 100%, 80%, 0.1)',
  [theme.breakpoints.up('sm')]: {
    marginTop: theme.spacing(10),
    height: 700,
  },
}));

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <StyledBox id="image">
      <Box
        id="home"
        sx={(theme) => ({
          width: '100%',
          backgroundImage:
            theme.palette.mode === 'light'
              ? 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 90%), transparent)'
              : 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 16%), transparent)',
          backgroundRepeat: 'no-repeat',
        })}
      >
        <Container
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pt: { xs: 14, sm: 20 },
            pb: { xs: 8, sm: 12 },
          }}
        >
          <Stack
            spacing={2}
            alignItems="center"
            useFlexGap
            sx={{ width: { xs: '100%', sm: '70%' } }}
          >
            <Typography
              variant="h1"
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                fontSize: 'clamp(1.875rem, 0.559vw + 1.516rem, 2.188rem)',
              }}
            >
              {t('Welcome')}
            </Typography>
            <Typography
              textAlign="center"
              sx={{ width: { sm: '100%', md: '80%' } }}
            >
              {/* We're here to hook you up with a squad of hardworking folks ready to get their hands dirty.
              Our website makes it a breeze to book the perfect workforce for your farm tasks.
              Say goodbye to endless searching and hello to efficient farming. Let's grow together!" */}
              {t('welcome-description')}
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1}
              useFlexGap
              sx={{ pt: 2, width: { xs: '100%', sm: 'auto' } }}
            >
              <Button variant="contained" color="primary" onClick={() => navigate('/signin')}>
                {t('Farmer')}
              </Button>

              <Button variant="contained" color="success" sx={{
                '&:hover': {
                  backgroundColor: 'green',
                },
              }}
                onClick={() => navigate('/signin')}
              >
                {t('Farm Worker')}
              </Button>
            </Stack>
            <Typography variant="caption" textAlign="center" >
              {t('By clicking you agree to our')}&nbsp;
              <Link component={RouterLink} to="/" color="primary">
                {t('Terms & Conditions')}
              </Link>
              .
            </Typography>
          </Stack>
        </Container>
      </Box>
    </StyledBox >
  );
}
