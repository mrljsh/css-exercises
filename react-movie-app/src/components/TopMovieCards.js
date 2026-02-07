import React, { useMemo } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Rating,
} from "@mui/material";
import ThreeDRotationIcon from "@mui/icons-material/ThreeDRotation";
import StarIcon from "@mui/icons-material/Star";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function TopMovieCards({ movies }) {
  const topMovies = useMemo(() => {
    return [...movies].sort((a, b) => b.ocena - a.ocena).slice(0, 3);
  }, [movies]);

  if (topMovies.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary" align="center">
        Nema filmova za prikaz
      </Typography>
    );
  }

  const medals = ["gold-card", "silver-card", "bronze-card"];

  return (
    <Box className="top-cards-container">
      {topMovies.map((movie, index) => (
        <Card key={movie.id} className={`movie-card ${medals[index]}`}>
          <Box className="rank-badge">#{index + 1}</Box>
          <CardMedia
            component="img"
            image={movie.slika || "https://via.placeholder.com/300x450?text=No+Image"}
            alt={movie.naziv}
            className="movie-card-image"
          />
          <CardContent className="movie-card-content">
            <Typography variant="h6" className="movie-card-title">
              {movie.naziv}
            </Typography>
            <Box className="movie-card-rating">
              <Rating
                value={movie.ocena / 2}
                precision={0.1}
                readOnly
                size="small"
              />
              <Chip
                icon={<StarIcon />}
                label={movie.ocena}
                color="warning"
                size="small"
                variant="outlined"
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              <strong>Režiser:</strong> {movie.reziser}
            </Typography>
            <Box className="movie-card-details">
              <Chip
                icon={<AccessTimeIcon />}
                label={`${movie.trajanje} min`}
                size="small"
                variant="outlined"
              />
              {movie.is3D && (
                <Chip
                  icon={<ThreeDRotationIcon />}
                  label="3D"
                  color="primary"
                  size="small"
                />
              )}
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default TopMovieCards;
