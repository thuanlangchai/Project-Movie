import React, { useEffect, useState } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import MovieForm from "../components/MovieForm";
import Pagination from "../components/Pagination";

export default function AdminMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchMovies = async (pageNum = 0) => {
    try {
      const res = await api.get(`/GetAllMovies?page=${pageNum}`);
      setMovies(res.data.content || res.data);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchMovies(page); }, [page]);

  const handleCreate = async (data) => {
    const payload = {
      title: data.title,
      urlImage: data.urlImage,
      urlVideo: data.urlVideo,
      categoryIds: data.categoryIds || [],
    };
    await api.post("/CreateMovie", payload);
    fetchMovies(page);
    setShowForm(false);
  };

  const handleUpdate = async (id, data) => {
    const payload = {
      title: data.title,
      urlImage: data.urlImage,
      urlVideo: data.urlVideo,
      categoryIds: data.categoryIds || [],
    };
    await api.put(`/UpdateMovie/${id}`, payload);
    fetchMovies(page);
    setEditing(null);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete movie?")) return;
    await api.delete(`/DeleteMovie/${id}`);
    fetchMovies(page);
  };

  return (
    <div className="admin-wrap">
      <div className="admin-bar">
        <h2>Quản lý phim</h2>
        <button className="btn primary" onClick={() => { setEditing(null); setShowForm(true); }}>+ Thêm phim</button>
      </div>

      <div className="movie-grid">
        {movies.map((m, idx) => (
          <MovieCard key={m.id ?? `${m.title}-${idx}`} movie={m} onEdit={(mv) => { setEditing(mv); setShowForm(true); }} onDelete={handleDelete} isAdmin />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} prevPage={() => setPage(p => Math.max(p - 1, 0))} nextPage={() => setPage(p => Math.min(p + 1, totalPages - 1))} />

      {showForm && (
        <MovieForm
          initial={editing}
          onCancel={() => { setShowForm(false); setEditing(null); }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}
      <style>{`
        .admin-wrap{min-height:100vh;padding:24px;background:linear-gradient(180deg,#0b1220,#020617)}
        .admin-bar{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
        .movie-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
        @media (max-width: 1024px){.movie-grid{grid-template-columns:repeat(3,1fr)}}
        @media (max-width: 768px){.movie-grid{grid-template-columns:repeat(2,1fr)}}
        @media (max-width: 480px){.movie-grid{grid-template-columns:1fr}}
        .btn.primary{background:#ef4444;border:1px solid #ef4444;color:#fff}
      `}</style>
    </div>
  );
}
