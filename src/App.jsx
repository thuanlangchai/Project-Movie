import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminMovies from "./pages/AdminMovies";
import Movies from "./pages/Movies";
import Navbar from "./components/Navbar";
import { getToken } from "./api/token";

function PrivateRoute({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="app-bg">
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/admin" element={<PrivateRoute><AdminMovies /></PrivateRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <style>{`
          .app-bg{min-height:100vh;background:radial-gradient(1200px 600px at 20% -10%,rgba(220,38,38,.12),transparent),radial-gradient(1000px 500px at 90% 10%,rgba(59,130,246,.12),transparent),linear-gradient(180deg,#0b1220,#020617)}
        `}</style>
      </div>
    </BrowserRouter>
  );
}
