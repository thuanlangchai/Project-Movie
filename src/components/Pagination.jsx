import React from "react";

export default function Pagination({ page, totalPages, prevPage, nextPage }) {
  return (
    <div className="row" style={{ justifyContent: "center", marginTop: "16px" }}>
      <button className="btn ghost" onClick={prevPage} disabled={page === 0}>◀ Trước</button>
      <span className="small">Trang {page + 1} / {totalPages}</span>
      <button className="btn ghost" onClick={nextPage} disabled={page + 1 >= totalPages}>Sau ▶</button>
    </div>
  );
}
