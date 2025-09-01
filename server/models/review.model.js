import mongoose, { Schema } from "mongoose";

const reviewSchema = new Schema(
  {
    movieId: {
      type: Number,   // movie ke liye number rakhna better hoga
      required: true,
      index: true,
    },
    user: {
      type: String,
      required: true,
      trim: true,
    },
    review: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema);

export default Review;
