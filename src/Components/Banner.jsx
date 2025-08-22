import React, { useEffect, useState } from "react";
import { fetchMovies } from "../api/Tmdb";
import "./Banner.css";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    // Fetch "popular" movies and pick one randomly
    fetchMovies("popular").then((data) => {
      const randomMovie = data[Math.floor(Math.random() * data.length)];
      setMovie(randomMovie);
    });
  }, []);

  if (!movie) return null;

  return (
    <header
      className="banner"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div className="banner-content">
        <h1 className="banner-title">{movie.title || movie.name}</h1>
        <p className="banner-description">
          {movie.overview?.length > 150
            ? movie.overview.slice(0, 150) + "..."
            : movie.overview}
        </p>
        <div className="banner-buttons">
          <button className="banner-btn">▶ Play</button>
          <button className="banner-btn">ℹ More Info</button>
        </div>
      </div>
      <div className="banner-fade"></div>
    </header>
  );
}

export default Banner;
