import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Grid, 
  Divider,
  Avatar,
  Paper
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ArtistDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = location.state || {};

  if (!user) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6">No artist data available</Typography>
        <Button 
          variant="outlined" 
          sx={{ mt: 2 }}
          onClick={() => navigate(-1)}
          startIcon={<ArrowBackIcon />}
        >
          Go Back
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 800, margin: '0 auto' }}>
      <Button 
        variant="outlined" 
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back to Artists
      </Button>

      <Card elevation={3}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
                <Avatar 
                  alt={user.username}
                  src={user.avatar || '/default-avatar.png'}
                  sx={{ width: 150, height: 150, mb: 2 }}
                />
                <Typography variant="h5" component="div" gutterBottom>
                  {user.username}
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  {user.role || 'Artist'}
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom sx={{ mb: 2, pb: 1, borderBottom: '1px solid #eee' }}>
                Profile Information
              </Typography>
              
              <Grid container spacing={2}>
                <DetailItem label="Email" value={user.email} />
                <DetailItem label="Join Date" value={new Date(user.createdAt || Date.now()).toLocaleDateString()} />
                <DetailItem label="Bio" value={user.bio || 'No bio available'} multiLine />
                
                {user.skills && user.skills.length > 0 && (
                  <DetailItem 
                    label="Skills" 
                    value={user.skills.join(', ')} 
                  />
                )}
                
                {user.website && (
                  <DetailItem 
                    label="Website" 
                    value={
                      <a href={user.website} target="_blank" rel="noopener noreferrer">
                        {user.website}
                      </a>
                    } 
                  />
                )}
              </Grid>
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 3 }} />
          
          {/* Additional sections can be added here */}
          <Typography variant="h6" gutterBottom>
            Artist's Artwork
          </Typography>
          <Paper elevation={0} sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Typography color="text.secondary">
              Artist's artwork will be displayed here
            </Typography>
          </Paper>
        </CardContent>
      </Card>
    </Box>
  );
};

// Helper component for consistent detail display
const DetailItem = ({ label, value, multiLine = false }) => (
  <Grid item xs={12}>
    <Typography variant="subtitle2" color="text.secondary">
      {label}:
    </Typography>
    {multiLine ? (
      <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
        {value}
      </Typography>
    ) : (
      <Typography variant="body1" sx={{ mb: 1 }}>
        {value}
      </Typography>
    )}
  </Grid>
);

export default ArtistDetails;
