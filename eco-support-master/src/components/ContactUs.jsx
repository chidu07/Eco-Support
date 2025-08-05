import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import { useTranslation } from "react-i18next";

export default function ContactForm() {
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
  };

  return (
    <Container
      id="contact-us"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: { xs: 3, sm: 6 },
      }}
    >
      <Typography
        component="h2"
        variant="h4"
        color="text.primary"
        sx={{
          width: { sm: '100%', md: '60%' },
          textAlign: { sm: 'left', md: 'center' },
        }}
      >
        {t('Contact Us')}
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={6} sm={6}>
            <TextField
              fullWidth
              id="name"
              label={t("Your Name")}
              variant="outlined"
              style={{
                '&:focus': {
                  outline: 'none',
                  border: 'none',
                },
              }}
              required
            />

          </Grid>
          <Grid item xs={6} sm={6}>
            <TextField
              fullWidth
              id="phone"
              label={t("Phone Number")}
              variant="outlined"
              required
            />
          </Grid>
          <Grid item xs={12} >
            <TextField
              fullWidth
              id="email"
              label={t("Your Email")}
              variant="outlined"
              type="email"
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              id="message"
              label={t("Your Message")}
              variant="outlined"
              multiline
              rows={6}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
            >
              {t('Submit')}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
}
