
import React from "react";
import MovieList from "../Components/MovieList"; // make sure this matches your actual folder name
import "./MoviePages.css"; // CSS should be in the same folder as MoviesPage.jsx

function MoviePages() {
  return (
    <div className="movies-page">
      <h1>Movies by Language</h1>
      <MovieList category="popular" title="English Movies" />
      <MovieList category="top_rated" title="Hindi Movies" />
      <MovieList category="upcoming" title="Tamil Movies" />
      <MovieList category="now_playing" title="Telugu Movies" />
    </div>
  );
}

export default MoviePages;
