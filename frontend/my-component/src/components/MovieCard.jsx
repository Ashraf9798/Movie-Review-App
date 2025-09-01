// src/components/MovieCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const IMG_PATH = "https://image.tmdb.org/t/p/w1280";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div className="column">
      <div className="card">
        <center>
          <img
            src={movie.poster_path ? IMG_PATH + movie.poster_path : "https://via.placeholder.com/300x450"}
            alt={movie.title}
            className="thumbnail"
          />
        </center>
        <h3>{movie.title}</h3>
        <button onClick={() => navigate(`/movie/${movie.id}`, { state: { title: movie.title } })}>
          Review
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
