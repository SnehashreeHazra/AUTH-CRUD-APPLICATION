import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import "./BookTable.css";

const BookTable = () => {
  const [books, setBooks] = useState([]);
  const [editingBookId, setEditingBookId] = useState(null);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: "",
    publicationYear: "",
    rating: "",
  });

  const { userData } = useContext(AppContext);

  const fetchBooks = () => {
    if (!userData) return;

    axios
      .get("http://localhost:4000/api/books", { withCredentials: true })
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.books;
        setBooks(data || []);
      })
      .catch((err) => console.error("Error fetching books:", err));
  };

  useEffect(() => {
    fetchBooks();
  }, [userData]);

  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formattedBook = {
      ...newBook,
      publicationYear: Number(newBook.publicationYear),
      rating: newBook.rating ? Number(newBook.rating) : undefined,
    };

    const url = editingBookId
      ? `http://localhost:4000/api/books/${editingBookId}`
      : "http://localhost:4000/api/books";

    const method = editingBookId ? axios.put : axios.post;

    method(url, formattedBook, { withCredentials: true })
      .then((res) => {
        if (res.status === 200) {
          fetchBooks();
          setNewBook({
            title: "",
            author: "",
            genre: "",
            publicationYear: "",
            rating: "",
          });
          setEditingBookId(null);
        } else {
          alert("Failed to save book");
        }
      })
      .catch((err) => {
        console.error("Error saving book:", err);
        alert("Something went wrong");
      });
  };

  const handleEdit = (book) => {
    setNewBook({
      title: book.title,
      author: book.author,
      genre: book.genre,
      publicationYear: book.publicationYear,
      rating: book.rating || "",
    });
    setEditingBookId(book._id);
  };

  const handleDelete = (bookId) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    axios
      .delete(`http://localhost:4000/api/books/${bookId}`, {
        withCredentials: true,
      })
      .then((res) => {
        if (res.status === 200) {
          fetchBooks();
        } else {
          alert("Failed to delete book");
        }
      })
      .catch((err) => {
        console.error("Error deleting book:", err);
        alert("Something went wrong");
      });
  };

  return (
    <div className="book-table-container">
      {userData ? (
        <>
          <div className="user-info">
            Welcome, <strong>{userData.name}</strong> (
            {userData.isAccountVerified ? "Verified ✅" : "Not Verified ❌"})
          </div>

          <h2 className="table-heading">Add a Book</h2>
          <form className="add-book-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={newBook.title}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="author"
              placeholder="Author"
              value={newBook.author}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="genre"
              placeholder="Genre"
              value={newBook.genre}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="publicationYear"
              placeholder="Year"
              value={newBook.publicationYear}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="rating"
              placeholder="Rating"
              value={newBook.rating}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
            />
            <button type="submit">
              {editingBookId ? "Update Book" : "Add Book"}
            </button>
          </form>

          <h2 className="table-heading">Books List</h2>

          <table className="book-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>Year</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.length > 0 ? (
                books.map((book) => (
                  <tr key={book._id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.genre}</td>
                    <td>{book.publicationYear}</td>
                    <td>{book.rating ?? "N/A"}</td>
                    <td>
                      <button
                        onClick={() => handleEdit(book)}
                        className="edit-btn"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(book._id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-data">
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      ) : (
        <div className="not-logged-in-message">
          <h3>Please log in to view and manage your books.</h3>
        </div>
      )}
    </div>
  );
};

export default BookTable;
