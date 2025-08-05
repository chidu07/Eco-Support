import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Home from '../components/Home';
import HowItWorks from '../components/HowItWorks';
import ContactForm from '../components/ContactUs';
import FAQ from '../components/FAQ';

export default function LandingPage() {
  return (
    <>
      <Home />
      <Box sx={{ bgcolor: 'background.default' }}>
        {/* <LogoCollection /> */}
        {/* <Features /> */}
        {/* <Divider /> */}
        {/* <Testimonials /> */}
        {/* <Divider /> */}
        <HowItWorks />
        {/* <Divider /> */}
        {/* <Pricing /> */}
        {/* <Divider /> */}
        <FAQ />
        <Divider />
        <ContactForm />
      </Box>

    </>
  );
}