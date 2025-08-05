/* eslint-disable react/prop-types */
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
// import Chart from './Chart';
// import Statistics from './Statistics';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { isMobileApp } from '../../utils/checkIsMobileApp';

function Statistics({ totalBookings, totalCost, pendingBookings, completedBookings, cancelledBookings }) {
  return (
    <List>
      <ListItem>
        <ListItemText primary="Total Bookings" secondary={totalBookings} />
      </ListItem>
      <ListItem>
        <ListItemText primary="Total Cost" secondary={`$${totalCost}`} />
      </ListItem>
      <ListItem>
        <ListItemText primary="Pending Bookings" secondary={pendingBookings} />
      </ListItem>
      <ListItem>
        <ListItemText primary="Completed Bookings" secondary={completedBookings} />
      </ListItem>
      <ListItem>
        <ListItemText primary="Cancelled Bookings" secondary={cancelledBookings} />
      </ListItem>
    </List>
  );
}


function FarmerDashboard() {
  // Sample data for demonstration
  const totalBookings = 10;
  const totalCost = 1500;
  const pendingBookings = 3;
  const completedBookings = 5;
  const cancelledBookings = 2;

  return (
    <Container maxWidth="lg" style={{ paddingTop: '40px', marginTop: isMobileApp() ? '0px' : '80px' }}>
      <Typography variant="h3" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2">
                Bookings Overview
              </Typography>
              {/* Include a chart component */}
              {/* <Chart /> */}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2">
                Statistics
              </Typography>
              {/* Include a statistics component */}
              <Statistics
                totalBookings={totalBookings}
                totalCost={totalCost}
                pendingBookings={pendingBookings}
                completedBookings={completedBookings}
                cancelledBookings={cancelledBookings}
              />
            </CardContent>
          </Card>
        </Grid>
        {/* Add more sections/components as needed */}
      </Grid>
    </Container>
  );
}

export default FarmerDashboard;
