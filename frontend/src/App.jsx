import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async (query = '') => {
    setLoading(true);
    try {
      const url = query 
        ? `http://localhost:5000/api/movies/search?q=${query}`
        : 'http://localhost:5000/api/movies';
      const response = await fetch(url);
      const data = await response.json();
      setMovies(data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(search);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🎬 MovieFlix</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">Search</button>
        </form>
      </header>

      <main className="container">
        {loading && <p className="loading">Loading...</p>}
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <img src={movie.poster} alt={movie.title} className="movie-poster" />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p className="genre">{movie.genre}</p>
                <div className="rating">⭐ {movie.rating}/10</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
