import React, { useState, useEffect } from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { WifiOff } from '@mui/icons-material';

/**
 * OfflineIndicator component
 * Displays a persistent indicator when the application is in offline mode
 */
const OfflineIndicator = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [firebaseOffline, setFirebaseOffline] = useState(false);

  useEffect(() => {
    // Handle online status changes
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    // Handle Firebase-specific connection events
    const handleFirebaseOffline = () => setFirebaseOffline(true);
    const handleFirebaseOnline = () => setFirebaseOffline(false);

    // Add event listeners
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('firebaseOffline', handleFirebaseOffline);
    window.addEventListener('firebaseOnline', handleFirebaseOnline);

    // Initial check
    setIsOffline(!navigator.onLine);

    // Cleanup
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('firebaseOffline', handleFirebaseOffline);
      window.removeEventListener('firebaseOnline', handleFirebaseOnline);
    };
  }, []);

  // Only show if either network or Firebase is offline
  if (!isOffline && !firebaseOffline) {
    return null;
  }

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'warning.main',
        color: 'warning.contrastText',
        borderRadius: 2,
        px: 2,
        py: 1,
        boxShadow: 3,
      }}
    >
      <WifiOff sx={{ mr: 1 }} />
      <Typography variant="body2" fontWeight="medium">
        {isOffline ? 'You are offline' : 'Firebase is offline'}
      </Typography>
      <Chip
        label="Offline Mode"
        size="small"
        color="default"
        sx={{ ml: 1, backgroundColor: 'rgba(0,0,0,0.2)' }}
      />
    </Box>
  );
};

export default OfflineIndicator;