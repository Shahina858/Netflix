import React from "react";
import MovieList from "../Components/MovieList"; // reuse MovieList for TV shows
import "./TvShowsPage.css";

function TvShowsPage() {
  return (
    <div className="tvshows-page">
      <h1>TV Shows</h1>
      {/* <MovieList category="airing_today" title="Airing Today" type="tv" />
      <MovieList category="on_the_air" title="Currently Airing" type="tv" /> */}
      <MovieList category="popular" title="Popular TV Shows" type="tv" />
      <MovieList category="top_rated" title="Top Rated TV Shows" type="tv" />
    </div>
  );
}

export default TvShowsPage;
