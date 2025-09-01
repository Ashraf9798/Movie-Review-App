import Review from "./models/review.model.js";

export default class ReviewsController {
  static async apiPostReview(req, res) {
    try {
      const { movieId, user, review } = req.body;
      const newReview = await Review.create({ movieId, user, review });
      res.json({ status: "success", review: newReview });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  static async apiGetReview(req, res) {
    try {
      const review = await Review.findById(req.params.id);
      if (!review) {
        return res.status(404).json({ error: "Not found" });
      }
      res.json(review);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  static async apiUpdateReview(req, res) {
    try {
      const { user, review } = req.body;
      const updated = await Review.findByIdAndUpdate(
        req.params.id,
        { user, review },
        { new: true }
      );

      if (!updated) {
        return res.status(404).json({ error: "Not found" });
      }

      res.json({ status: "success", review: updated });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  static async apiDeleteReview(req, res) {
    try {
      const deleted = await Review.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Not found" });
      }
      res.json({ status: "success" });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  static async apiGetReviews(req, res) {
    try {
      const movieId = req.params.id;
      const reviews = await Review.find({ movieId: parseInt(movieId) });
      res.json(reviews);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }
}
