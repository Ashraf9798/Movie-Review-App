// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";

const API_KEY = "41ee980e4b5f05f6693fda00eb7c4fd4"; 
const BASE_URL = "https://api.themoviedb.org/3";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchMovies(`${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&page=1`);
  }, []);

  const fetchMovies = (url) => {
    fetch(url)
      .then(res => res.json())
      .then(data => setMovies(data.results || []))
      .catch(err => console.error(err));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query) return;
    fetchMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    setQuery("");
  };

  return (
    <div>
      <Navbar query={query} setQuery={setQuery} handleSearch={handleSearch} />
      <section id="section">
        <div className="row">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
