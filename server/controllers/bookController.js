import BookModel from "../models/bookModel.js";

// @desc    Create a new book
// @route   POST /api/books
// @access  Private (or Public depending on your setup)
export const createBook = async (req, res) => {
  const { title, author, genre, publicationYear, rating } = req.body;

  if (!title || !author || !genre || !publicationYear) {
    return res
      .status(400)
      .json({ message: "All required fields must be filled" });
  }

  const year = Number(publicationYear);
  const score = rating !== undefined ? Number(rating) : undefined;

  if (isNaN(year) || year < 0) {
    return res.status(400).json({ message: "Invalid publication year" });
  }

  if (score !== undefined && (score < 0 || score > 5)) {
    return res.status(400).json({ message: "Rating must be between 0 and 5" });
  }

  try {
    const newBook = await BookModel.create({
      title,
      author,
      genre,
      publicationYear: year,
      rating: score,
      user: req.userId,
    });

    res
      .status(200)
      .json({ message: "Book created successfully.", book: newBook });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create book", error: error.message });
  }
};

// @desc    Get all books
// @route   GET /api/books
// @access  Public
export const getAllBooks = async (req, res) => {
  try {
    if (req.userId) {
      // Fetch books created by the logged-in user
      const books = await BookModel.find({ user: req.userId });
      return res.json(books);
    }

    // Otherwise return nothing or public books (your call)
    res.status(401).json({ message: "Unauthorized access" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch books", error: error.message });
  }
};

// @desc    Get a single book by ID
// @route   GET /api/books/:id
// @access  Public
import mongoose from "mongoose";

export const getBookById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid book ID" });
  }

  try {
    const book = await BookModel.findById(id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json(book);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching book", error: error.message });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private
export const updateBook = async (req, res) => {
  const { title, author, genre, publicationYear, rating } = req.body;

  try {
    const book = await BookModel.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    // Update fields if provided
    book.title = title || book.title;
    book.author = author || book.author;
    book.genre = genre || book.genre;
    book.publicationYear = publicationYear || book.publicationYear;
    book.rating = rating ?? book.rating;

    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating book", error: error.message });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private
export const deleteBook = async (req, res) => {
  try {
    const book = await BookModel.findById(req.params.id);

    if (!book) return res.status(404).json({ message: "Book not found" });

    // ✅ Check if the book belongs to the logged-in user
    if (book.user.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this book" });
    }

    await book.deleteOne();
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting book", error: error.message });
  }
};
