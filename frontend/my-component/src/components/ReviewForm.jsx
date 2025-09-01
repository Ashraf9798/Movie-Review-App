// src/components/ReviewForm.jsx
import React, { useState } from "react";

const APILINK = "https://movie-review-app-1-y4j6.onrender.com/api/v1/reviews/";

function ReviewForm({ movieId, reloadReviews }) {
  const [user, setUser] = useState("");
  const [review, setReview] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user || !review) return;

    fetch(APILINK + "new", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user, review, movieId }),
    })
      .then((res) => res.json())
      .then(() => {
        setUser("");
        setReview("");
        reloadReviews(); // Refresh the list
      });
  };

  return (
    <div className="card" style={{ marginBottom: "20px" }}>
      <h3>New Review</h3>
      <form onSubmit={handleSubmit}>
        <p>
          <strong>User:</strong>
          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </p>
        <p>
          <strong>Review:</strong>
          <input
            type="text"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </p>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default ReviewForm;
