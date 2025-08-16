import express from "express";
import {
  createBook,
  deleteBook,
  getAllBooks,
  getBookById,
  updateBook,
} from "../controllers/bookController.js";
import userAuth from "../middleware/userAuth.js";

const bookRouter = express.Router();

bookRouter.route("/").get(userAuth, getAllBooks).post(userAuth, createBook);
bookRouter
  .route("/:id")
  .get(userAuth, getBookById)
  .put(userAuth, updateBook)
  .delete(userAuth, deleteBook);

export default bookRouter;
