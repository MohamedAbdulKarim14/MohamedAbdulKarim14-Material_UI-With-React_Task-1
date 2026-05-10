import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Pagination,
  Stack,
  useTheme,
} from '@mui/material';

export default function Movie() {
  const theme = useTheme();
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    if (!apiKey) {
      setError(
        'TMDB API key not configured. Add VITE_TMDB_API_KEY to your .env file.',
      );
      return;
    }

    const fetchMovies = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&language=en-US&page=${currentPage}`,
        );
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        const data = await res.json();
        setMovies(data.results ?? []);
        setTotalPages(Math.min(data.total_pages ?? 1, 500));
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [currentPage, apiKey]);

  if (error) {
    return (
      <Box sx={{ p: 2, color: 'error.main' }}>
        <Typography variant="body2">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {isLoading ? (
        <Stack alignItems="center" py={4}>
          <CircularProgress />
        </Stack>
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {movies.map((movie) => (
              <Grid item key={movie.id} xs={6} sm={4} md={3} lg={2}>
                <Card
                  sx={{
                    backgroundColor: theme.palette.background.paper,
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardMedia
                    component="img"
                    image={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : 'https://via.placeholder.com/500x750?text=No+Image'
                    }
                    alt={movie.title}
                    sx={{ aspectRatio: '2/3', objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: 1 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 'bold',
                        display: 'block',
                      }}
                      noWrap
                    >
                      {movie.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Stack alignItems="center">
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(_, page) => setCurrentPage(page)}
              color="primary"
              sx={{ '& .MuiPaginationItem-root': { color: theme.palette.text.primary } }}
            />
          </Stack>
        </>
      )}
    </Box>
  );
}
