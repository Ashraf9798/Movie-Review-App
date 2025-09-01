// src/pages/MovieDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import ReviewList from "../components/ReviewList";
import ReviewForm from "../components/ReviewForm";

const APILINK = "https://movie-review-app-1-y4j6.onrender.com/api/v1/reviews/";

function MovieDetails() {
  const { id } = useParams(); // Get movie ID from URL
  const location = useLocation(); // Get state passed from Home
  const movieTitle = location.state?.title || "Movie Title";

  const [reviews, setReviews] = useState([]);

  // Fetch all reviews for this movie
  const reloadReviews = () => {
    fetch(`${APILINK}movie/${id}`)
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    reloadReviews();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Reviews for:</h1>
      <h3>{movieTitle}</h3>

      {/* New Review Form */}
      <ReviewForm movieId={id} reloadReviews={reloadReviews} />

      {/* Existing Reviews */}
      <ReviewList
        reviews={reviews}
        movieId={id}
        reloadReviews={reloadReviews}
      />
    </div>
  );
}

export default MovieDetails;
