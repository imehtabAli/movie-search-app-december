import "./MovieCard.css"

function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <h2>{movie.title}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />

          <div className="modal-info">
            <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
            <p><strong>Language:</strong> {movie.original_language}</p>
            <p><strong>Release:</strong> {movie.release_date}</p>
            <p className="overview">{movie.overview}</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default MovieModal;