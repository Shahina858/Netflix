import React, { useEffect, useState } from "react";
import { fetchMovies } from "../api/Tmdb";
import MovieCard from "./MovieCard";
import "./MovieList.css";

function MovieList({ category, title }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchMovies(category).then((data) => {
      setMovies(data);
      setLoading(false);
    });
  }, [category]);

  return (
    <div className="movie-list-section">
      <h2>{title}</h2>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="movie-list">
          {movies.length > 0 ? (
            movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
          ) : (
            <p>No movies found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default MovieList;
