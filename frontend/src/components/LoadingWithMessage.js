import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  LinearProgress,
  Alert,
  Container
} from '@mui/material';

const LoadingWithMessage = ({ loading, error, children }) => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showSlowMessage, setShowSlowMessage] = useState(false);

  useEffect(() => {
    let interval;
    if (loading) {
      setTimeElapsed(0);
      setShowSlowMessage(false);
      
      interval = setInterval(() => {
        setTimeElapsed(prev => {
          const newTime = prev + 1;
          if (newTime >= 10) {
            setShowSlowMessage(true);
          }
          return newTime;
        });
      }, 1000);
    } else {
      setTimeElapsed(0);
      setShowSlowMessage(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [loading]);

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress size={60} sx={{ mb: 3 }} />
        
        <Typography variant="h5" gutterBottom>
          Loading delicious recipes...
        </Typography>
        
        {showSlowMessage && (
          <>
            <Alert severity="info" sx={{ mb: 3, textAlign: 'left' }}>
              <Typography variant="body2" gutterBottom>
                <strong>Taking longer than usual?</strong>
              </Typography>
              <Typography variant="body2">
                Our server is waking up! This happens on the first visit and usually takes 30-60 seconds. 
                Thanks for your patience! 🍳
              </Typography>
            </Alert>
            
            <Box sx={{ width: '100%', mb: 2 }}>
              <LinearProgress />
            </Box>
            
            <Typography variant="body2" color="text.secondary">
              Time elapsed: {timeElapsed}s
            </Typography>
          </>
        )}
        
        {timeElapsed > 0 && timeElapsed < 10 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Connecting to server... ({timeElapsed}s)
          </Typography>
        )}
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert 
          severity="warning" 
          sx={{ mb: 3 }}
        >
          <Typography variant="h6" gutterBottom>
            Server Starting Up
          </Typography>
          <Typography variant="body2" gutterBottom>
            {error}
          </Typography>
          <Typography variant="body2">
            💡 <strong>Tip:</strong> Bookmark this page and the server will stay active longer!
          </Typography>
        </Alert>
      </Container>
    );
  }

  return children;
};

export default LoadingWithMessage;