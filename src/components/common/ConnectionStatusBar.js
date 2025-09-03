import React, { useState, useEffect } from 'react';
import { Alert, Snackbar, IconButton } from '@mui/material';
import { Close as CloseIcon, WifiOff, Wifi } from '@mui/icons-material';

/**
 * ConnectionStatusBar component
 * Displays connection status alerts when online/offline status changes
 */
const ConnectionStatusBar = () => {
  const [open, setOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Handle online status changes
    const handleOnline = () => {
      setIsOnline(true);
      setMessage('Connection restored. Syncing data...');
      setOpen(true);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setMessage('You are offline. Some features may be limited.');
      setOpen(true);
    };

    // Handle Firebase-specific connection events
    const handleFirebaseOffline = (event) => {
      setIsOnline(false);
      setMessage(event.detail.message || 'Firebase connection lost. Working in offline mode.');
      setOpen(true);
    };

    const handleFirebaseOnline = (event) => {
      setIsOnline(true);
      setMessage(event.detail.message || 'Firebase connection restored.');
      setOpen(true);
    };

    // Add event listeners
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('firebaseOffline', handleFirebaseOffline);
    window.addEventListener('firebaseOnline', handleFirebaseOnline);

    // Initial check
    setIsOnline(navigator.onLine);

    // Cleanup
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('firebaseOffline', handleFirebaseOffline);
      window.removeEventListener('firebaseOnline', handleFirebaseOnline);
    };
  }, []);

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={6000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        severity={isOnline ? 'success' : 'warning'}
        icon={isOnline ? <Wifi /> : <WifiOff />}
        action={
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={handleClose}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default ConnectionStatusBar;