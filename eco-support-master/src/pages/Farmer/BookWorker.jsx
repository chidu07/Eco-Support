import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { isMobileApp } from '../../utils/checkIsMobileApp';

function BookWorker() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    workType: '',
    numberOfWorkers: '',
    dateFrom: '',
    dateTo: '',
    location: '',
    paymentType: '',
  });
  const [isOneDay, setIsOneDay] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckboxChange = (e) => {
    setIsOneDay(e.target.checked);
    if (e.target.checked) {
      setFormData({
        ...formData,
        dateTo: '', // Reset dateTo if one day selected
      });
    }
  };

  const handleGetLocation = () => {
    // Logic to get current location goes here
    // Example: navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
    // successCallback will have the current position information
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Perform booking submission logic here using formData
    console.log('Booking submitted:', formData);
  };


  return (
    <Container maxWidth="lg" sx={{
      padding: { xs: '20px', md: '140px' },
      marginTop: isMobileApp() ? '0px' : { xs: '100px', md: '0px' }
    }}
    >
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ marginBottom: '20px' }}>
        Back
      </Button>
      <Typography variant="h3" align="center" gutterBottom fontWeight={'bold'}>
        Book Workers
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2} mb={3}>
          <Grid item xs={12}>
            <FormControl fullWidth variant="outlined" required>
              <InputLabel>Work Type</InputLabel>
              <Select
                value={formData.workType}
                onChange={handleChange}
                label="Work Type"
                name="workType"
              >
                <MenuItem value="">Select Work Type</MenuItem>
                <MenuItem value="Construction">Agriculture</MenuItem>
                <MenuItem value="Cleaning">Cleaning</MenuItem>
                <MenuItem value="Gardening">Gardening</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Number of Workers"
              type="number"
              variant="outlined"
              name="numberOfWorkers"
              value={formData.numberOfWorkers}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Date From"
              type="date"
              variant="outlined"
              name="dateFrom"
              value={formData.dateFrom}
              onChange={handleChange}
              InputLabelProps={{
                shrink: true,
              }}
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Date To"
              type="date"
              variant="outlined"
              name="dateTo"
              value={formData.dateTo}
              onChange={handleChange}
              InputLabelProps={{
                shrink: true,
              }}
              disabled={isOneDay}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={<Checkbox checked={isOneDay} onChange={handleCheckboxChange} />}
              label="One Day Job"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Location"
              variant="outlined"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              InputProps={{
                endAdornment: (
                  <Button onClick={handleGetLocation} variant="contained" color="primary" size="small">
                    <LocationOnIcon />
                  </Button>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth variant="outlined" required>
              <InputLabel>Payment Type</InputLabel>
              <Select
                value={formData.paymentType}
                onChange={handleChange}
                label="Payment Type"
                name="paymentType"
              >
                <MenuItem value="">Select Payment Type</MenuItem>
                <MenuItem value="Online">Online</MenuItem>
                <MenuItem value="Cash">Cash</MenuItem>
                {/* Add more payment types as needed */}
              </Select>
            </FormControl>
            <Typography variant="body2" color="textSecondary" mt={1}>
              Note: Payment will be made after the work is completed.
            </Typography>
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" color="success" fullWidth sx={{
          '&:hover': {
            backgroundColor: '#52bc12',
          },
        }}>
          Book
        </Button>
      </form>
    </Container>
  );
}

export default BookWorker;
