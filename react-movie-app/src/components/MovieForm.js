import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Box,
} from "@mui/material";

const emptyMovie = {
  naziv: "",
  ocena: "",
  reziser: "",
  trajanje: "",
  is3D: false,
  slika: "",
};

function MovieForm({ open, onClose, onSave, movieToEdit }) {
  const [movie, setMovie] = useState(emptyMovie);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (movieToEdit) {
      setMovie({ ...movieToEdit });
    } else {
      setMovie({ ...emptyMovie });
    }
    setErrors({});
  }, [movieToEdit, open]);

  const validate = () => {
    const newErrors = {};
    if (!movie.naziv.trim()) newErrors.naziv = "Naziv je obavezan";
    if (movie.ocena === "" || movie.ocena < 1 || movie.ocena > 10)
      newErrors.ocena = "Ocena mora biti između 1 i 10";
    if (!movie.reziser.trim()) newErrors.reziser = "Režiser je obavezan";
    if (!movie.trajanje || movie.trajanje <= 0)
      newErrors.trajanje = "Trajanje mora biti pozitivno";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setMovie((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave({
        ...movie,
        ocena: parseFloat(movie.ocena),
        trajanje: parseInt(movie.trajanje, 10),
      });
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {movieToEdit ? "Izmeni film" : "Dodaj novi film"}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField
            label="Naziv"
            name="naziv"
            value={movie.naziv}
            onChange={handleChange}
            error={!!errors.naziv}
            helperText={errors.naziv}
            fullWidth
          />
          <TextField
            label="Ocena (1-10)"
            name="ocena"
            type="number"
            inputProps={{ min: 1, max: 10, step: 0.1 }}
            value={movie.ocena}
            onChange={handleChange}
            error={!!errors.ocena}
            helperText={errors.ocena}
            fullWidth
          />
          <TextField
            label="Režiser"
            name="reziser"
            value={movie.reziser}
            onChange={handleChange}
            error={!!errors.reziser}
            helperText={errors.reziser}
            fullWidth
          />
          <TextField
            label="Trajanje (min)"
            name="trajanje"
            type="number"
            inputProps={{ min: 1 }}
            value={movie.trajanje}
            onChange={handleChange}
            error={!!errors.trajanje}
            helperText={errors.trajanje}
            fullWidth
          />
          <FormControlLabel
            control={
              <Checkbox
                name="is3D"
                checked={movie.is3D}
                onChange={handleChange}
              />
            }
            label="3D Film"
          />
          <TextField
            label="URL slike"
            name="slika"
            value={movie.slika}
            onChange={handleChange}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Otkaži
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {movieToEdit ? "Sačuvaj izmene" : "Dodaj"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default MovieForm;
