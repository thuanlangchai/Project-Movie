import React from "react";

export default function MovieCard({ movie, onEdit, onDelete, isAdmin }) {
  return (
    <div className="movie-card card">
      <img src={movie.urlImage || "/no-image.jpg"} alt={movie.title} />
      <h4>{movie.title}</h4>
      <p className="small">{movie.categoryList?.join(", ")}</p>
      <div className="controls">
        <a href={movie.urlVideo} target="_blank" rel="noreferrer" className="btn ghost small">
          Xem phim
        </a>
        {isAdmin && (
          <>
            <button className="btn ghost" onClick={() => onEdit(movie)}>Edit</button>
            <button className="btn" onClick={() => onDelete(movie.id)}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}
