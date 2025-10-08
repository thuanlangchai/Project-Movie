import React, { useState } from "react";
import api from "../api/axios";
import { saveToken, saveRole } from "../api/token";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ gmail: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/login", form);
      const token = res.data?.accessToken;
      if (token) {
        try {
          const base64Url = token.split(".")[1];
          const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
          const payload = JSON.parse(atob(base64));
          if (payload?.role) saveRole(payload.role);
        } catch (_) {}
        saveToken(token);
        nav("/");
      }
    } catch (err) { alert(err?.response?.data?.message || "Login failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-head">
          <div className="brand">🎬 MovieZone</div>
          <h2>Đăng nhập</h2>
          <p className="muted">Chào mừng trở lại — đăng nhập để tiếp tục</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <div className="grid">
            <div className="field">
              <label>Gmail</label>
              <input placeholder="you@gmail.com" name="gmail" type="email" value={form.gmail} onChange={(e) => setForm({...form, gmail: e.target.value})} required />
            </div>
            <div className="field pw">
              <label>Mật khẩu</label>
              <input placeholder="Mật khẩu" type={showPw?"text":"password"} name="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required />
              <button type="button" className="toggle" onClick={()=>setShowPw(v=>!v)}>{showPw?"Ẩn":"Hiện"}</button>
            </div>
          </div>

          <div className="actions">
            <div className="muted small">Quên mật khẩu? Tính năng sẽ sớm có.</div>
            <div className="btns">
              <Link to="/register" className="btn ghost">Tạo tài khoản</Link>
              <button className="btn primary" disabled={loading}>{loading?"Đang vào...":"Đăng nhập"}</button>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        .auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(1200px 600px at 20% -10%,rgba(220,38,38,.2),transparent),radial-gradient(1000px 500px at 90% 10%,rgba(59,130,246,.18),transparent),linear-gradient(180deg,#0b1220,#020617)}
        .auth-card{width:100%;max-width:720px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.06);box-shadow:0 20px 60px rgba(2,6,23,.6);border-radius:16px;padding:28px}
        .auth-head{text-align:center;margin-bottom:16px}
        .brand{font-weight:800;color:#60a5fa;letter-spacing:.5px;margin-bottom:6px}
        .muted{color:#9aa4b2}.small{font-size:12px}
        .auth-form{display:flex;flex-direction:column;gap:14px}
        .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .field{display:flex;flex-direction:column;gap:6px}
        label{font-size:13px;color:#cbd5e1}
        input{padding:12px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#e5e7eb;outline:none}
        input:focus{border-color:#60a5fa;box-shadow:0 0 0 3px rgba(96,165,250,.2)}
        .pw{position:relative}.pw .toggle{position:absolute;right:8px;top:30px;border:1px solid rgba(255,255,255,.1);background:transparent;color:#e5e7eb;padding:6px 10px;border-radius:8px;cursor:pointer}
        .actions{display:flex;align-items:center;justify-content:space-between;margin-top:4px}
        .btns{display:flex;gap:8px}
        .btn{padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:transparent;color:#e5e7eb;cursor:pointer}
        .btn.primary{background:#3b82f6;border-color:#3b82f6;color:white}
        .btn:hover{opacity:.92}
        @media (max-width: 720px){.grid{grid-template-columns:1fr}.actions{flex-direction:column;align-items:flex-start;gap:10px}}
      `}</style>
    </div>
  );
}
