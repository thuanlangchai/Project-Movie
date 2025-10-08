import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import api from "../api/axios"; // dùng instance axios chung

function MovieList({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        let res;
        if (searchQuery && searchQuery.trim() !== "") {
          // 🔍 Tìm kiếm
          res = await api.get(`/auth/SearchMovies?q=${searchQuery}`);
          setMovies(res.data.content || res.data); // tùy API trả về
          setTotalPages(1);
        } else {
          // 📄 Lấy tất cả phim có phân trang
          res = await api.get(`/auth/GetAllMovies?page=${page}&size=12`);
          setMovies(res.data.content || res.data);
          setTotalPages(res.data.totalPages || 1);
        }
      } catch (error) {
        console.error("Lỗi khi lấy danh sách phim:", error);
      }
    };

    fetchMovies();
  }, [page, searchQuery]);

  return (
    <div className="movie-list">
      <div className="grid">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p style={{ textAlign: "center" }}>Không có phim nào 😢</p>
        )}
      </div>

      {/* 🔢 Pagination */}
      {!searchQuery && (
        <div className="pagination">
          <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            ⬅ Prev
          </button>
          <span>
            Trang {page + 1}/{totalPages}
          </span>
          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
}

export default MovieList;
