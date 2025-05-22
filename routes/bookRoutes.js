import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import BookController from "../controllers/bookController.js";

const router = express.Router();

router.get("/contentcloud/books", authenticateToken, BookController.getAllBooks);
router.get(
  "/contentcloud/book/:id",
  authenticateToken,
  BookController.getBookByID
);

export default router;
