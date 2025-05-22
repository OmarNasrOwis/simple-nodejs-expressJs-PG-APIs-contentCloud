import pool from "../config/db.js";
import { authenticateToken } from "../middleware/auth.js";

const getAllBooks = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM books");
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No books found" });
    }
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error fetching books:", err.message);
    res.status(500).json({ error: "Server error", message: err.message });
  }
};

const getBookByID = async (req, res) => {
  const bookId = req.params.id;

  if (isNaN(bookId)) {
    return res.status(400).json({ message: "Invalid book ID format" });
  }

  try {
    const result = await pool.query("SELECT * FROM books WHERE id = $1", [
      bookId,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching book by ID:", err.message);
    res.status(500).json({ error: "Server error", message: err.message });
  }
};

export default {
  getAllBooks,
  getBookByID,
};
