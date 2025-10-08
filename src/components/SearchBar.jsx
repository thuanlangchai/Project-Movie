import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/GetAllCategory");
        setCategories(res.data || []);
      } catch (err) {
        console.error("Lỗi khi tải thể loại:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query, selectedCategory);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="row"
      style={{ marginBottom: "16px", gap: "8px" }}
    >
      <input
        type="text"
        placeholder="Tìm phim..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">Tất cả thể loại</option>
        {categories.map((c, index) => (
          <option key={index} value={c.categories}>
            {c.categories}
          </option>
        ))}
      </select>
      <button className="btn">Tìm</button>
    </form>
  );
}
