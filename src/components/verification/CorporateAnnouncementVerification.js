import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Grid, TextField, Button,
  Card, CardContent, CardHeader, Divider, CircularProgress,
  Alert, List, ListItem, ListItemText, ListItemIcon
} from '@mui/material';
import { CheckCircle, Cancel, Search, VerifiedUser } from '@mui/icons-material';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';

const CorporateAnnouncementVerification = () => {
  const [announcementId, setAnnouncementId] = useState('');
  const [loading, setLoading] = useState(false);
  const [announcement, setAnnouncement] = useState(null);
  const [error, setError] = useState(null);
  const [verificationResult, setVerificationResult] = useState(null);

  const handleInputChange = (e) => {
    setAnnouncementId(e.target.value);
    setAnnouncement(null);
    setError(null);
    setVerificationResult(null);
  };

  const verifyAnnouncement = async () => {
    if (!announcementId.trim()) {
      setError('Please enter an announcement ID');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // Query Firestore for the announcement
      const announcementsRef = collection(db, 'corporateAnnouncements');
      const q = query(announcementsRef, where('id', '==', announcementId));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        setError('No announcement found with this ID');
        setAnnouncement(null);
        setVerificationResult(null);
      } else {
        const doc = querySnapshot.docs[0];
        const announcementData = { id: doc.id, ...doc.data() };
        setAnnouncement(announcementData);
        
        // Simulate verification process
        setTimeout(() => {
          // In a real app, this would be a more complex verification process
          const isVerified = announcementData.verified || Math.random() > 0.3;
          setVerificationResult({
            verified: isVerified,
            source: isVerified ? 'Official Exchange Database' : null,
            timestamp: new Date().toISOString(),
            confidence: isVerified ? Math.floor(Math.random() * 20) + 80 : Math.floor(Math.random() * 30) + 20
          });
          setLoading(false);
        }, 1500);
      }
    } catch (err) {
      console.error('Error verifying announcement:', err);
      setError('Failed to verify announcement. Please try again.');
      setAnnouncement(null);
      setVerificationResult(null);
      setLoading(false);
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Corporate Announcement Verification
        </Typography>
        <Typography variant="body1" paragraph>
          Verify the authenticity of corporate announcements by entering the announcement ID.
        </Typography>
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              label="Announcement ID"
              variant="outlined"
              value={announcementId}
              onChange={handleInputChange}
              placeholder="Enter the announcement ID"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              onClick={verifyAnnouncement}
              startIcon={<Search />}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify'}
            </Button>
          </Grid>
        </Grid>
        
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
        
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        )}
        
        {announcement && verificationResult && (
          <Box sx={{ mt: 4 }}>
            <Card>
              <CardHeader 
                title="Announcement Details" 
                subheader={`ID: ${announcement.id}`}
              />
              <Divider />
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" gutterBottom>
                      Company: {announcement.company}
                    </Typography>
                    <Typography variant="body2" paragraph>
                      Date: {announcement.date}
                    </Typography>
                    <Typography variant="body2" paragraph>
                      Exchange: {announcement.exchange}
                    </Typography>
                    <Typography variant="body2" paragraph>
                      Category: {announcement.category}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle1" gutterBottom>
                      Verification Result:
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      {verificationResult.verified ? (
                        <CheckCircle color="success" sx={{ mr: 1 }} />
                      ) : (
                        <Cancel color="error" sx={{ mr: 1 }} />
                      )}
                      <Typography>
                        {verificationResult.verified ? 'Verified Authentic' : 'Verification Failed'}
                      </Typography>
                    </Box>
                    <Typography variant="body2" paragraph>
                      Confidence: {verificationResult.confidence}%
                    </Typography>
                    {verificationResult.verified && (
                      <Typography variant="body2" paragraph>
                        Source: {verificationResult.source}
                      </Typography>
                    )}
                    <Typography variant="body2" paragraph>
                      Timestamp: {new Date(verificationResult.timestamp).toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>
                
                <Divider sx={{ my: 2 }} />
                
                <Typography variant="h6" gutterBottom>
                  Announcement Content
                </Typography>
                <Typography variant="body2" paragraph>
                  {announcement.content || 'No content available'}
                </Typography>
                
                {verificationResult.verified && (
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Button
                      variant="outlined"
                      color="success"
                      startIcon={<VerifiedUser />}
                    >
                      Download Verification Certificate
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default CorporateAnnouncementVerification;