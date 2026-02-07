import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Box,
  Tooltip,
  TableSortLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function MovieTable({ movies, onEdit, onDelete }) {
  const [filterText, setFilterText] = useState("");
  const [filterField, setFilterField] = useState("naziv");
  const [sortDirection, setSortDirection] = useState("asc");

  const handleSortToggle = () => {
    setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const filteredAndSortedMovies = useMemo(() => {
    let result = [...movies];

    // Filter
    if (filterText.trim()) {
      result = result.filter((movie) => {
        const value = movie[filterField];
        if (typeof value === "boolean") {
          return value
            ? "da".includes(filterText.toLowerCase())
            : "ne".includes(filterText.toLowerCase());
        }
        return String(value).toLowerCase().includes(filterText.toLowerCase());
      });
    }

    // Sort by naziv
    result.sort((a, b) => {
      const cmp = a.naziv.localeCompare(b.naziv);
      return sortDirection === "asc" ? cmp : -cmp;
    });

    return result;
  }, [movies, filterText, filterField, sortDirection]);

  return (
    <Box>
      <Box sx={{ display: "flex", gap: 2, mb: 2, alignItems: "center" }}>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Filter po</InputLabel>
          <Select
            value={filterField}
            label="Filter po"
            onChange={(e) => setFilterField(e.target.value)}
          >
            <MenuItem value="naziv">Naziv</MenuItem>
            <MenuItem value="reziser">Režiser</MenuItem>
            <MenuItem value="ocena">Ocena</MenuItem>
            <MenuItem value="trajanje">Trajanje</MenuItem>
            <MenuItem value="is3D">3D</MenuItem>
          </Select>
        </FormControl>
        <TextField
          size="small"
          label="Pretraži..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          sx={{ flexGrow: 1 }}
        />
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                <TableSortLabel
                  active
                  direction={sortDirection}
                  onClick={handleSortToggle}
                  sx={{
                    color: "#fff !important",
                    "& .MuiTableSortLabel-icon": { color: "#fff !important" },
                  }}
                >
                  Naziv
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                Ocena
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                Režiser
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                Trajanje (min)
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                3D
              </TableCell>
              <TableCell
                sx={{ color: "#fff", fontWeight: "bold" }}
                align="center"
              >
                Akcije
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedMovies.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Nema filmova za prikaz
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSortedMovies.map((movie) => (
                <TableRow
                  key={movie.id}
                  hover
                  sx={{
                    "&:nth-of-type(even)": {
                      backgroundColor: "rgba(0, 0, 0, 0.04)",
                    },
                  }}
                >
                  <TableCell>{movie.naziv}</TableCell>
                  <TableCell>{movie.ocena}</TableCell>
                  <TableCell>{movie.reziser}</TableCell>
                  <TableCell>{movie.trajanje}</TableCell>
                  <TableCell>{movie.is3D ? "Da" : "Ne"}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Izmeni">
                      <IconButton
                        color="primary"
                        onClick={() => onEdit(movie)}
                        size="small"
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Obriši">
                      <IconButton
                        color="error"
                        onClick={() => onDelete(movie.id)}
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default MovieTable;
