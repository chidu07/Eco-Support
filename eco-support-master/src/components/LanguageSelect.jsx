import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'kn', name: 'Kannada' },
];

export default function LanguageSelect() {
  const [open, setOpen] = useState(!localStorage.getItem('selectedLanguage'));
  const [selectedLanguage, setSelectedLanguage] = useState('');

  const handleClose = () => {
    setOpen(false);
  };

  const handleLanguageSelect = (event) => {
    setSelectedLanguage(event.target.value);
  };

  const handleLanguageSubmit = () => {
    if (!selectedLanguage) return;
    localStorage.setItem('selectedLanguage', selectedLanguage);
    handleClose();
    window.location.reload();
  };

  return (
    <div>
      <Dialog open={open} maxWidth="sm" fullWidth BackdropClick="ignore">
        <DialogTitle style={{ fontWeight: 'bold', fontSize: "30px" }}>Select Language</DialogTitle>
        <div style={{ padding: '20px' }}>
          <FormControl fullWidth>
            <InputLabel id="language-select-label">Language *</InputLabel>
            <Select
              labelId="language-select-label"
              id="language-select"
              value={selectedLanguage}
              onChange={handleLanguageSelect}
              fullWidth
              required
            >
              {languages.map((language) => (
                <MenuItem key={language.code} value={language.code}>
                  {language.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
        <DialogActions>
          <Button onClick={handleLanguageSubmit} color="primary" variant="contained">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
