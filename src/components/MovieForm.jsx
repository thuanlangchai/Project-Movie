import React, { useState, useEffect } from "react";
import api from "../api/axios";

export default function MovieForm({ initial, onCancel, onCreate, onUpdate }) {
  const [form, setForm] = useState({
    title: initial?.title || "",
    urlImage: initial?.urlImage || "",
    urlVideo: initial?.urlVideo || "",
    categoryList: initial?.categoryList || [],
  });
  const [allCategories, setAllCategories] = useState([]); // {id, name}

  useEffect(() => {
    setForm({
      title: initial?.title || "",
      urlImage: initial?.urlImage || "",
      urlVideo: initial?.urlVideo || "",
      categoryList: initial?.categoryList || [],
    });
  }, [initial]);

  useEffect(() => {
    let mounted = true;
    api.get("/GetAllCategory").then(res => {
      const raw = res.data?.content || res.data || [];
      const normalized = raw.map(c => {
        if (typeof c === "string") return { id: c, name: c };
        return { id: c.id ?? c.categories ?? c.name, name: c.categories ?? c.name ?? String(c.id) };
      });
      if (mounted) setAllCategories(normalized);
    }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    if (name === "categoryList") {
      setForm({ ...form, categoryList: value.split(",").map(c => c.trim()) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (initial) onUpdate(initial.id, form);
    else onCreate(form);
  };

  const toggleCategory = (id) => {
    setForm(prev => {
      const ids = prev.categoryIds || [];
      const exists = ids.includes(id);
      const nextIds = exists ? ids.filter(x => x !== id) : [...ids, id];
      return { ...prev, categoryIds: nextIds };
    });
  };

  return (
    <div className="card" style={{ maxWidth: 760 }}>
      <h4>{initial ? "Edit Movie" : "Create Movie"}</h4>
      <form className="form" onSubmit={submit}>
        <input name="title" placeholder="Title" value={form.title} onChange={change} />
        <input name="urlImage" placeholder="Image URL" value={form.urlImage} onChange={change} />
        <input name="urlVideo" placeholder="Video URL" value={form.urlVideo} onChange={change} />
        <div>
          <div className="small" style={{marginBottom:6}}>Thể loại</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {allCategories.map((c) => {
              const active = (form.categoryIds || []).includes(c.id);
              return (
                <button key={c.id} type="button" onClick={() => toggleCategory(c.id)}
                        className={"chip" + (active ? " active" : "")}>{c.name}</button>
              );
            })}
          </div>
        </div>
        <div className="row">
          <button className="btn" type="submit">{initial ? "Update" : "Create"}</button>
          <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        </div>
      </form>
      <style>{`
        .chip{padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.15);background:transparent;color:#e5e7eb;cursor:pointer}
        .chip.active{background:#ef4444;border-color:#ef4444;color:#fff}
      `}</style>
    </div>
  );
}
