import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { isMobileApp } from '../../utils/checkIsMobileApp';

const FarmerProfile = () => {
  return (
    <Container maxWidth="md" sx={{ marginTop: isMobileApp() ? '0px' : '100px' }}>
      <Box sx={{ mt: 6 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            {/* <Typography variant="h4" gutterBottom>
              My Profile
            </Typography> */}
            <Divider />
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Avatar alt="User Avatar" src="" sx={{ width: 150, height: 150 }} />
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h6" gutterBottom>
              Personal Information
            </Typography>
            <Typography variant="body1">
              Name: Bo Lee
            </Typography>
            <Typography variant="body1">
              Email: bolee@ma.ga
            </Typography>
            <Typography variant="body1">
              Location: Kudla, India
            </Typography>
            {/* Add more fields as needed */}
            <Box sx={{ mt: 2 }}>
              <Button variant="contained" color="primary">
                Edit Profile
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default FarmerProfile;
