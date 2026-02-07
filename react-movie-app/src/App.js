import React, { useState, useCallback } from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Divider,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MovieTable from "./components/MovieTable";
import MovieForm from "./components/MovieForm";
import TopMovieCards from "./components/TopMovieCards";
import moviesData from "./data/moviesData";
import "./App.css";

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [formOpen, setFormOpen] = useState(false);
  const [movieToEdit, setMovieToEdit] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null });

  const showSnackbar = useCallback((message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleAddClick = () => {
    setMovieToEdit(null);
    setFormOpen(true);
  };

  const handleEditClick = (movie) => {
    setMovieToEdit(movie);
    setFormOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteConfirm({ open: true, id });
  };

  const handleDeleteConfirm = () => {
    setMovies((prev) => prev.filter((m) => m.id !== deleteConfirm.id));
    setDeleteConfirm({ open: false, id: null });
    showSnackbar("Film je uspešno obrisan", "info");
  };

  const handleSave = (movie) => {
    if (movie.id) {
      setMovies((prev) => prev.map((m) => (m.id === movie.id ? movie : m)));
      showSnackbar("Film je uspešno izmenjen");
    } else {
      const newId = movies.length > 0 ? Math.max(...movies.map((m) => m.id)) + 1 : 1;
      setMovies((prev) => [...prev, { ...movie, id: newId }]);
      showSnackbar("Film je uspešno dodat");
    }
  };

  return (
    <div className="App">
      <Box className="app-header">
        <Typography variant="h3" className="app-title">
          Filmoteka
        </Typography>
        <Typography variant="subtitle1" className="app-subtitle">
          Aplikacija za upravljanje filmovima
        </Typography>
      </Box>

      <Container maxWidth="lg" className="app-content">
        {/* Top 3 Section */}
        <Box className="section">
          <Typography variant="h5" className="section-title">
            Top 3 filma po oceni
          </Typography>
          <TopMovieCards movies={movies} />
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Table Section */}
        <Box className="section">
          <Box className="section-header">
            <Typography variant="h5" className="section-title">
              Lista svih filmova
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddClick}
              className="add-button"
            >
              Dodaj film
            </Button>
          </Box>
          <MovieTable
            movies={movies}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        </Box>
      </Container>

      {/* Form Dialog */}
      <MovieForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        movieToEdit={movieToEdit}
      />

      {/* Delete Confirmation */}
      <Dialog
        open={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, id: null })}
      >
        <DialogTitle>Potvrda brisanja</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Da li ste sigurni da želite da obrišete ovaj film?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteConfirm({ open: false, id: null })}
            color="inherit"
          >
            Otkaži
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Obriši
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App;
