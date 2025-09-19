import express from "express";
import Review from "../models/Review.js";
import Book from "../models/Book.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

// Get reviews for a book
router.get("/:bookId", async (req, res) => {
  const { bookId } = req.params;
  const reviews = await Review.find({ book: bookId }).populate("user", "name").sort({ createdAt: -1 });
  res.json(reviews);
});

// Add or update a review for a book
router.post("/:bookId", requireAuth, async (req, res) => {
  const { bookId } = req.params;
  const { rating, comment } = req.body;
  if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: "Rating must be 1-5" });
  let review = await Review.findOne({ book: bookId, user: req.user._id });
  if (review) {
    review.rating = rating;
    review.comment = comment;
    await review.save();
  } else {
    review = await Review.create({ book: bookId, user: req.user._id, rating, comment });
  }
  res.status(201).json(review);
});

// Delete a review
router.delete("/:bookId", requireAuth, async (req, res) => {
  const { bookId } = req.params;
  const review = await Review.findOneAndDelete({ book: bookId, user: req.user._id });
  if (!review) return res.status(404).json({ message: "Review not found" });
  res.json({ message: "Deleted" });
});

export default router;
