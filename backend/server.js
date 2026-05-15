import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const movies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi', rating: 8.8, poster: 'https://via.placeholder.com/300x400?text=Inception' },
  { id: 2, title: 'The Dark Knight', genre: 'Action', rating: 9.0, poster: 'https://via.placeholder.com/300x400?text=The+Dark+Knight' },
  { id: 3, title: 'Interstellar', genre: 'Sci-Fi', rating: 8.6, poster: 'https://via.placeholder.com/300x400?text=Interstellar' },
  { id: 4, title: 'Pulp Fiction', genre: 'Crime', rating: 8.9, poster: 'https://via.placeholder.com/300x400?text=Pulp+Fiction' },
  { id: 5, title: 'Forrest Gump', genre: 'Drama', rating: 8.8, poster: 'https://via.placeholder.com/300x400?text=Forrest+Gump' },
  { id: 6, title: 'The Matrix', genre: 'Sci-Fi', rating: 8.7, poster: 'https://via.placeholder.com/300x400?text=The+Matrix' },
  { id: 7, title: 'Gladiator', genre: 'Action', rating: 8.5, poster: 'https://via.placeholder.com/300x400?text=Gladiator' },
  { id: 8, title: 'Avatar', genre: 'Sci-Fi', rating: 7.8, poster: 'https://via.placeholder.com/300x400?text=Avatar' }
];

app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  res.json(movie || { error: 'Movie not found' });
});

app.get('/api/movies/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const results = movies.filter(m => m.title.toLowerCase().includes(query));
  res.json(results);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
