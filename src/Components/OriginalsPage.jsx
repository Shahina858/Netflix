import React from "react";
import MovieList from "../Components/MovieList";
import "./OriginalsPage.css";

function OriginalsPage() {
  return (
    <div className="originals-page">
      <h1>Netflix Originals</h1>
      <MovieList category="discover/tv?with_networks=213" title="Originals" />
    </div>
  );
}

export default OriginalsPage;
