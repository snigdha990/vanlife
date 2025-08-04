import React, { useEffect, useState } from 'react';

export default function Review() {
  // Example: mock reviews list
  const [reviews, setReviews] = useState([
    {
      id: 1,
      reviewer: "Jane Doe",
      comment: "Amazing van, had a great trip!",
      rating: 5
    },
    {
      id: 2,
      reviewer: "John Smith",
      comment: "Van was clean and comfortable.",
      rating: 4
    }
  ]);


  return (
    <div className="host-reviews">
      <h1>Reviews</h1>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <ul>
          {reviews.map(({ id, reviewer, comment, rating }) => (
            <li key={id} className="review-item">
              <h3>{reviewer}</h3>
              <p>Rating: {rating} / 5</p>
              <p>{comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
