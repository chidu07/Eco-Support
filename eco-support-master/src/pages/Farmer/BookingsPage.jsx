import { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import CancelIcon from '@mui/icons-material/Cancel';
import { styled } from '@mui/material/styles';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import { useMediaQuery } from '@mui/material';
import { isMobileApp } from '../../utils/checkIsMobileApp';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

const bookings = [
  { id: 1, name: 'John Doe', date: '2024-04-25', time: '10:00 AM', workersNeeded: 3, status: 'Pending' },
  { id: 2, name: 'Jane Smith', date: '2024-04-26', time: '2:00 PM', workersNeeded: 2, status: 'Ongoing' },
  // Add more booking objects as needed
];

function BookingsPage() {
  const [filter, setFilter] = useState('Pending');
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 600px)');

  const handleMarkCompleted = () => {
    // Logic to mark booking as completed
  };

  const handleCancel = () => {
    // Logic to cancel booking
  };

  const handleDelete = () => {
    // Logic to delete booking
  };

  const renderTable = () => (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell>Name</StyledTableCell>
            <StyledTableCell>Date</StyledTableCell>
            <StyledTableCell>Time</StyledTableCell>
            <StyledTableCell>Workers Needed</StyledTableCell>
            <StyledTableCell>Actions</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bookings.filter((booking) => booking.status === filter).map((booking) => (
            <TableRow key={booking.id}>
              <StyledTableCell>{booking.name}</StyledTableCell>
              <StyledTableCell>{booking.date}</StyledTableCell>
              <StyledTableCell>{booking.time}</StyledTableCell>
              <StyledTableCell>{booking.workersNeeded}</StyledTableCell>
              <StyledTableCell>
                <Button size="small" onClick={() => handleMarkCompleted(booking.id)} startIcon={<CheckIcon />}>
                  Mark as Completed
                </Button>
                <Button size="small" onClick={() => handleCancel(booking.id)} startIcon={<CancelIcon />}>
                  Cancel
                </Button>
                <IconButton size="small" onClick={() => handleDelete(booking.id)} aria-label="delete">
                  <DeleteIcon />
                </IconButton>
              </StyledTableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderCardList = () => (
    <div>
      {bookings.filter((booking) => booking.status === filter).map((booking) => (
        <Card key={booking.id} sx={{ marginBottom: '20px' }}>
          <CardContent>
            <Typography variant="h6">{booking.name}</Typography>
            <Typography variant="body2" color="textSecondary">Date: {booking.date}</Typography>
            <Typography variant="body2" color="textSecondary">Time: {booking.time}</Typography>
            <Typography variant="body2" color="textSecondary">Workers Needed: {booking.workersNeeded}</Typography>
          </CardContent>
          <CardActions>
            <Button size="small" onClick={() => handleMarkCompleted(booking.id)} startIcon={<CheckIcon />}>
              Mark as Completed
            </Button>
            <Button size="small" onClick={() => handleCancel(booking.id)} startIcon={<CancelIcon />}>
              Cancel
            </Button>
            <IconButton size="small" onClick={() => handleDelete(booking.id)} aria-label="delete">
              <DeleteIcon />
            </IconButton>
          </CardActions>
        </Card>
      ))}
    </div>
  );

  return (
    <Container maxWidth="lg" style={{ paddingTop: '40px', marginTop: isMobileApp() ? '0px' : '80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h3" gutterBottom>
          Bookings
        </Typography>
        <Button color="primary" variant="contained" onClick={() => navigate('/farmer/book')}>Book Worker</Button>
      </div>
      <Tabs value={filter} onChange={(e, newValue) => setFilter(newValue)} aria-label="Booking Status">
        <Tab label="Pending" value="Pending" />
        <Tab label="Ongoing" value="Ongoing" />
        <Tab label="Completed" value="Completed" />
      </Tabs>
      {isMobile ? renderCardList() : renderTable()}
    </Container>
  );
}

export default BookingsPage;
