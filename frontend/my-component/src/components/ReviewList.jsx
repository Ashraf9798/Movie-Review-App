// src/components/ReviewList.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const APILINK = "https://movie-review-app-1-y4j6.onrender.com/api/v1/reviews/";

function ReviewList({ reviews, movieId, reloadReviews }) {
  const [editingId, setEditingId] = useState(null);
  const [editReview, setEditReview] = useState("");
  const [editUser, setEditUser] = useState("");
  
  const navigate = useNavigate();

  const startEdit = (review) => {
    setEditingId(review._id);
    setEditReview(review.review);
    setEditUser(review.user);
  };

  const saveEdit = () => {
    fetch(APILINK + editingId, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ review: editReview, user: editUser }),
    })
      .then((res) => res.json())
      .then(() => {
        setEditingId(null);
        reloadReviews();
      });
  };

  const deleteReview = (id) => {
    fetch(APILINK + id, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => reloadReviews());
  };

  return (
    <div>
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          backgroundColor: "#007bff",
          color: "white",
          padding: "10px 16px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Exit
      </button>
      {reviews.map((r) => (
        <div key={r._id} className="card" style={{ marginBottom: "15px" }}>
          {editingId === r._id ? (
            <div>
              <p>
                <strong>Review:</strong>{" "}
                <input
                  type="text"
                  value={editReview}
                  onChange={(e) => setEditReview(e.target.value)}
                />
              </p>
              <p>
                <strong>User:</strong>{" "}
                <input
                  type="text"
                  value={editUser}
                  onChange={(e) => setEditUser(e.target.value)}
                />
              </p>
              <button onClick={saveEdit}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </div>
          ) : (
            <div>
              <p>
                <strong>Review:</strong> {r.review}
              </p>
              <p>
                <strong>User:</strong> {r.user}
              </p>
              <button onClick={() => startEdit(r)}>Edit</button>
              <button onClick={() => deleteReview(r._id)}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ReviewList;
