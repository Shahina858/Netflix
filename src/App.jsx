import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import MovieList from "./Components/MovieList";
import MoviesPage from "./pages/MoviesPage";
// import TvShowsPage from "./pages/TvShowsPage"; // ✅ add TV Shows page

import "./App.css";
import TvShows from "./pages/TvShows";
import Original from "./pages/Original";
import Footer from "./Components/Footer";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Banner />
                <MovieList category="popular" title="Popular Movies" />
                <MovieList category="top_rated" title="Top Rated Movies" />
                <MovieList category="upcoming" title="Upcoming Movies" />
              </>
            }
          />

          {/* Movies Page */}
          <Route path="/movies" element={<MoviesPage />} />

          {/* TV Shows Page */}
          <Route path="/tvshows" element={<TvShows />} />

          {/* Originals Page */}
          <Route path="/original" element={<Original />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
