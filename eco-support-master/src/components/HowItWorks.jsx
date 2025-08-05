import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import { useTranslation } from "react-i18next";

export default function HowItWorks() {
  const { t } = useTranslation();

  const items = [
    {
      icon: <AccountCircleOutlinedIcon />,
      title: t('Sign Up as Farmer or Worker'),
      description:
        t('Choose your role and sign up on eco-connect.'),
    },
    {
      icon: <AssignmentOutlinedIcon />,
      title: t('For Farmers'),
      description:
        t('Fill out the form with your requirements: how many workers needed, date, time, and type of work.'),
    },
    {
      icon: <NotificationsNoneOutlinedIcon />,
      title: t('For Workers'),
      description:
        t('Receive notifications or calls from us when work is available. You can accept or reject the work based on your availability.',)
    },

    {
      icon: <HomeWorkOutlinedIcon />,
      title: t('Work Confirmation'),
      description:
        t('Once a worker accepts the job, farmers will receive confirmation along with the worker details.'),
    },
    {
      icon: <ScheduleOutlinedIcon />,
      title: t('Manage Schedule'),
      description:
        t('Easily manage your schedule and track your upcoming and past jobs on eco-connect.'),
    },
    {
      icon: <CheckCircleOutlinedIcon />,
      title: t('Job Completion'),
      description: t(`Mark the job as completed once it's done, and leave feedback for the worker to help build a trustworthy community.`),
    },
    {
      icon: <PaymentOutlinedIcon />,
      title: t('Payment'),
      description:
        t('Payment will occur after the work is completed. We accept both online and offline payment methods for your convenience.'),
    },
  ];


  return (
    <Box
      id="how-it-works"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        color: 'white',
        bgcolor: 'hsl(220, 30%, 2%)',
        '@media (max-width: 600px)': {
          marginTop: '100px'
        }
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 3, sm: 6 },
        }}
      >
        <Box
          sx={{
            width: { sm: '100%', md: '60%' },
            textAlign: { sm: 'left', md: 'center' },
          }}
        >
          <Typography component="h2" variant="h4">
            {t('How It Works?')}
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400' }}>
            {/* Explore why our product stands out: adaptability, durability,
            user-friendly design, and innovation. Enjoy reliable customer support and
            precision in every detail. */}
          </Typography>
        </Box>
        <Grid container spacing={2.5}>
          {items.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Stack
                direction="column"
                color="inherit"
                component={Card}
                spacing={1}
                useFlexGap
                sx={{
                  p: 3,
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'hsla(220, 25%, 25%, .3)',
                  background: 'transparent',
                  backgroundColor: 'grey.900',
                  boxShadow: 'none',
                }}
              >
                <Box sx={{ opacity: '50%' }}>{item.icon}</Box>
                <div>
                  <Typography fontWeight="medium" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {item.description}
                  </Typography>
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
