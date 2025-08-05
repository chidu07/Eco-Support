import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PublicLayout } from './pages/layouts/PublicLayout';
import { FarmerLayout } from './pages/layouts/FarmerLayout';
import LandingPage from './pages/LandingPage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
//Farmer
import BookWorker from './pages/Farmer/BookWorker';
import BookingsPage from './pages/Farmer/BookingsPage';
import FarmerDashboard from './pages/Farmer/FarmerDashboard';
import FarmerProfile from './pages/Farmer/FarmerProfile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
        </Route>
        <Route path="/farmer" element={<FarmerLayout />}>
          <Route index element={<>Hello</>} />
          <Route path="book" element={<BookWorker />} />
          <Route path="bookings" element={<BookingsPage />} />
          <Route path="dashboard" element={<FarmerDashboard />} />
          <Route path="profile" element={<FarmerProfile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
