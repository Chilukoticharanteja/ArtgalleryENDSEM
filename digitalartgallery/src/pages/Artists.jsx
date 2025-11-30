import React, { useEffect, useState } from "react";
import { 
  Box, 
  Typography, 
  Divider, 
  Card, 
  CardContent, 
  Grid, 
  Button, 
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton
} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { useData } from "../components/DataContent";

const Artists = () => {
  const { artistData } = useData();
  const [artists, setArtists] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [open, setOpen] = useState(false);

  // Load artists from localStorage
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("users")) || {};
    const artistList = storedData.Artist || [];
    setArtists(artistList);
  }, []);

  const handleDeleteUser = (username) => {
    const storedData = JSON.parse(localStorage.getItem("users")) || {};
    const updatedArtists = artists.filter((a) => a.username !== username);

    storedData.Artist = updatedArtists;
    localStorage.setItem("users", JSON.stringify(storedData));
    setArtists(updatedArtists);
  };

  const handleViewUser = (user) => {
    setSelectedArtist(user);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedArtist(null);
  };

  // Get artworks by the selected artist from artistData context
  const getArtistArtworks = () => {
    if (!selectedArtist || !artistData) return [];
    return artistData[selectedArtist.username] || [];
  };

  return (
    <Box>
      <Box sx={{ textAlign: "center", mt: 3 }}>
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            backgroundColor: "rgba(20, 0, 0, 0.88)",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            display: "inline-block",
          }}
        >
          Artists Management
        </Typography>
      </Box>
      <Divider sx={{ mb: 2 }} />
      {artists.length === 0 ? (
        <Typography>No artists available.</Typography>
      ) : (
        artists.map((user, index) => (
          <Card key={index} sx={{ mb: 2 }}>
            <CardContent>
              <Grid container alignItems="center" justifyContent="space-between">
                <Grid item>
                  <Typography variant="h6">{user.username}</Typography>
                  <Typography color="text.secondary">Email: {user.email}</Typography>
                  <Typography color="text.secondary">Role: Artist</Typography>
                </Grid>
                <Grid item>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => handleViewUser(user)}
                      sx={{ mr: 1 }}
                    >
                      View
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDeleteUser(user.username)}
                    >
                      Delete
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))
      )}

      {/* Artwork Preview Modal */}
      <Dialog 
        open={open} 
        onClose={handleClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">
              {selectedArtist?.username}'s Artwork
            </Typography>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedArtist && (
            <Box>
              {getArtistArtworks().length > 0 ? (
                <Grid container spacing={2}>
                  {getArtistArtworks().map((artwork, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Card>
                        <Box 
                          component="img"
                          src={artwork.image}
                          alt={artwork.title}
                          sx={{ 
                            width: '100%', 
                            height: 200, 
                            objectFit: 'cover' 
                          }}
                        />
                        <CardContent>
                          <Typography variant="h6">{artwork.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {artwork.description}
                          </Typography>
                          <Typography variant="subtitle1" color="primary">
                            {artwork.price}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography variant="body1" textAlign="center" p={3}>
                  No artwork found for this artist.
                </Typography>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Artists;