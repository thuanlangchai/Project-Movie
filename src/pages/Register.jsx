import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name:"", gmail: "", password: "", phone: "", address: "", age: "" });
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, age: Number(form.age) || 0 };
      await api.post("/register", payload);
      alert("Đăng ký thành công");
      nav("/login");
    } catch (err) { alert(err?.response?.data?.message || "Register failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-head">
          <div className="brand">🎬 MovieZone</div>
          <h2>Tạo tài khoản</h2>
          <p className="muted">Điền thông tin để bắt đầu trải nghiệm xem phim</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <div className="grid">
            <div className="field">
              <label>Họ tên</label>
              <input placeholder="Nguyễn Văn A" name="name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="field">
              <label>Gmail</label>
              <input placeholder="you@gmail.com" type="email" name="gmail" value={form.gmail} onChange={(e) => setForm({...form, gmail: e.target.value})} required />
            </div>
          </div>

          <div className="grid">
            <div className="field pw">
              <label>Mật khẩu</label>
              <input placeholder="Tối thiểu 6 ký tự" type={showPw ? "text" : "password"} name="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required />
              <button type="button" className="toggle" onClick={() => setShowPw(v => !v)}>{showPw ? 'Ẩn' : 'Hiện'}</button>
            </div>
            <div className="field">
              <label>Số điện thoại</label>
              <input placeholder="0xxxxxxxxx" name="phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
            </div>
          </div>

          <div className="grid">
            <div className="field">
              <label>Địa chỉ</label>
              <input placeholder="Số nhà, đường, quận/huyện" name="address" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} />
            </div>
            <div className="field">
              <label>Tuổi</label>
              <input placeholder="18" type="number" min="0" name="age" value={form.age} onChange={(e) => setForm({...form, age: e.target.value})} />
            </div>
          </div>

          <div className="actions">
            <div className="muted small">Bằng cách đăng ký, bạn đồng ý với điều khoản sử dụng.</div>
            <div className="btns">
              <Link to="/login" className="btn ghost">Đã có tài khoản</Link>
              <button className="btn primary" type="submit" disabled={loading}>{loading ? "Đang tạo..." : "Đăng ký"}</button>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        .auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(1200px 600px at 20% -10%,rgba(220,38,38,.2),transparent),radial-gradient(1000px 500px at 90% 10%,rgba(59,130,246,.18),transparent),linear-gradient(180deg,#0b1220,#020617)}
        .auth-card{width:100%;max-width:860px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.06);box-shadow:0 20px 60px rgba(2,6,23,.6);border-radius:16px;padding:28px}
        .auth-head{text-align:center;margin-bottom:16px}
        .brand{font-weight:800;color:#60a5fa;letter-spacing:.5px;margin-bottom:6px}
        .auth-head h2{margin:0 0 4px 0}
        .muted{color:#9aa4b2}
        .small{font-size:12px}
        .auth-form{display:flex;flex-direction:column;gap:14px}
        .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .field{display:flex;flex-direction:column;gap:6px}
        label{font-size:13px;color:#cbd5e1}
        input{padding:12px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#e5e7eb;outline:none}
        input:focus{border-color:#60a5fa;box-shadow:0 0 0 3px rgba(96,165,250,.2)}
        .pw{position:relative}
        .pw .toggle{position:absolute;right:8px;top:30px;border:1px solid rgba(255,255,255,.1);background:transparent;color:#e5e7eb;padding:6px 10px;border-radius:8px;cursor:pointer}
        .actions{display:flex;align-items:center;justify-content:space-between;margin-top:4px}
        .btns{display:flex;gap:8px}
        .btn{padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:transparent;color:#e5e7eb;cursor:pointer}
        .btn.primary{background:#ef4444;border-color:#ef4444;color:white}
        .btn:hover{opacity:.92}
        @media (max-width: 720px){.grid{grid-template-columns:1fr}.actions{flex-direction:column;align-items:flex-start;gap:10px}}
      `}</style>
    </div>
  );
}
