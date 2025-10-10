import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");

  const fetchMovies = async (search = "", categoryName = "", pageNum = 0) => {
    setLoading(true);
    try {
      let res;
      if (search) {
        res = await api.post(`/SearchMovies?q=${encodeURIComponent(search)}&page=${pageNum}`);
      } else if (categoryName) {
        res = await api.post(`/CategoryMovies?category=${encodeURIComponent(categoryName)}&page=${pageNum}`);
      } else {
        res = await api.get(`/GetAllMovies?page=${pageNum}`);
      }
      const data = res?.data ?? {};
      const list = Array.isArray(data) ? data : (Array.isArray(data.content) ? data.content : []);
      setMovies(list);
      setTotalPages(Number.isFinite(data.totalPages) ? data.totalPages : 1);
    } catch (err) {
      console.error("Lỗi khi tải phim:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
    api.get("/GetAllCategory").then(res => {
      const raw = res.data?.content || res.data || [];
      const normalized = raw.map((c) => typeof c === "string" ? c : (c.categories || c.name || c));
      setCategories(normalized);
    }).catch(() => {});
  }, []);

  const applyFilter = () => {
    setPage(0);
    fetchMovies(q, category, 0);
  };

  const nextPage = () => {
    if (page + 1 < totalPages) {
      const newPage = page + 1;
      setPage(newPage);
      fetchMovies(q, category, newPage);
    }
  };

  const prevPage = () => {
    if (page > 0) {
      const newPage = page - 1;
      setPage(newPage);
      fetchMovies(q, category, newPage);
    }
  };

  return (
    <div className="page-wrap">
      <div className="filter-bar">
        <input placeholder="Tìm phim..." value={q} onChange={(e)=>setQ(e.target.value)} />
        <select value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value="">Tất cả thể loại</option>
          {categories.map((c)=> <option key={c} value={c}>{c}</option>)}
        </select>
        <button className="btn" onClick={applyFilter}>Tìm</button>
      </div>

      {loading && <p>Loading...</p>}

      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((m, idx) => (
            <div key={idx} className="movie-card">
              <img
                src={m.urlImage || "/no-image.jpg"}
                alt={m.title}
                className="movie-img"
              />
              <h4>{m.title}</h4>
              <p className="small">{(m.categoryList || m.categoryNames || []).join(", ")}</p>
              <div className="controls">
                <a
                  href={m.urlVideo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn ghost small"
                >
                  Xem ngay ▶
                </a>
              </div>
            </div>
          ))
        ) : (
          <p>Không có phim nào.</p>
        )}
      </div>

      {/* Pagination */}
      <div
        className="row"
        style={{ justifyContent: "center", marginTop: "16px", gap: "8px" }}
      >
        <button className="btn ghost" onClick={prevPage} disabled={page === 0}>
          ◀ Trước
        </button>
        <span className="small">
          Trang {page + 1} / {totalPages}
        </span>
        <button
          className="btn ghost"
          onClick={nextPage}
          disabled={page + 1 >= totalPages}
        >
          Sau ▶
        </button>
      </div>

      {/* Styles */}
      <style>
        {`
          .page-wrap{min-height:100vh;padding:24px;background:linear-gradient(180deg,#0b1220,#020617)}
          .filter-bar{display:flex;gap:8px;align-items:center;margin:16px 0}
          .filter-bar input,.filter-bar select{padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:#0f172a;color:#e5e7eb;outline:none}
          .filter-bar select{min-width:200px;appearance:none;background-image:linear-gradient(45deg,transparent 50%, #e5e7eb 50%),linear-gradient(135deg,#e5e7eb 50%,transparent 50%),linear-gradient(#0f172a,#0f172a);background-position:calc(100% - 20px) calc(1em + 2px),calc(100% - 15px) calc(1em + 2px),100% 0;background-size:5px 5px,5px 5px,2.5em 100%;background-repeat:no-repeat}
          .filter-bar select:focus{border-color:#60a5fa;box-shadow:0 0 0 3px rgba(96,165,250,.2)}
          .filter-bar option{background:#111827;color:#e5e7eb}
          .movie-grid {display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
          @media (max-width: 1024px){.movie-grid{grid-template-columns:repeat(3,1fr)}}
          @media (max-width: 768px){.movie-grid{grid-template-columns:repeat(2,1fr)}}
          @media (max-width: 480px){.movie-grid{grid-template-columns:1fr}}
          .movie-card {
            background: #222;
            padding: 12px;
            border-radius: 8px;
            color: #fff;
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .movie-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 20px rgba(0,0,0,0.5);
          }
          .movie-img {
            width: 100%;
            height: 250px;
            object-fit: cover;
            border-radius: 6px;
          }
          .controls {
            margin-top: 8px;
          }
          .btn {
            padding: 6px 12px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
          }
          .btn.ghost {
            background: transparent;
            border: 1px solid #fff;
            color: #fff;
          }
          .btn:hover {
            opacity: 0.9;
          }
        `}
      </style>
    </div>
  );
}
