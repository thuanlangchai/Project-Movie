import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import "../styles/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="home-container">
      <h1 className="home-title">🎬 MovieZone</h1>
      <SearchBar onSearch={setSearchQuery} />
      <MovieList searchQuery={searchQuery} />
    </div>
  );
}

export default Home;
