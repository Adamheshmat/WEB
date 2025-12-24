import { useState } from "react";
import "./index.css"; ;

class Movie {
  constructor(name, comment, rating) {
    this.name = name;
    this.comment = comment;
    this.rating = rating;
  }
}

function App() {
  const [movies, setMovies] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(1);

  const addMovie = () => {
    const newMovie = new Movie(name, comment, rating);
    setMovies([...movies, newMovie]);

    setName("");
    setComment("");
    setRating(1);
  };

  const deleteMovie = (index) => {
    setMovies(movies.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1 className="title">🎬 Movies List</h1>

      <div className="form">
        <input
          className="input"
          placeholder="Movie Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          placeholder="Comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <select className="select" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map(num => (
            <option key={num} value={num}>{"⭐".repeat(num)}</option>
          ))}
        </select>

        <button className="add-button" onClick={addMovie}>Add Movie</button>
      </div>

      <ul className="movie-list">
        {movies.map((movie, index) => (
          <li key={index} className="movie-item">
            <b>{movie.name}</b> — {"⭐".repeat(movie.rating)}
            <p className="comment">{movie.comment}</p>
            <button className="remove-button" onClick={() => deleteMovie(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
