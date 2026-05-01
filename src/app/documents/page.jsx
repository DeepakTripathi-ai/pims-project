"use client";
import { useEffect, useState } from "react";
import "./style.css";

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState("");
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: ""
  });

  const [newCategory, setNewCategory] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // 📥 LOAD DATA
  const loadData = async () => {
    const d = await fetch("/api/documents").then(r => r.json());
    const c = await fetch("/api/categories").then(r => r.json());
    setDocs(d);
    setCategories(c);
  };

  useEffect(() => {
    loadData();
  }, []);

  // 🔍 SEARCH
  const filteredDocs = docs.filter(d =>
    d.title.toLowerCase().includes(q.toLowerCase().trim())
);

  // 📤 UPLOAD
  const handleUpload = async () => {
    if (!file) return alert("Select file");

    const data = new FormData();
    data.append("file", file);

    const uploadRes = await fetch("/api/upload-file", {
      method: "POST",
      body: data
    });

    const result = await uploadRes.json();

    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.title,
        category: form.category,
        file_path: result.path
      })
    });

    alert("Uploaded");
    loadData();
  };

  // 🗑 DELETE DOCUMENT
  const handleDelete = async (id) => {
    await fetch(`/api/documents/${id}`, { method: "DELETE" });
    loadData();
  };

  // ➕ ADD CATEGORY
  const addCategory = async () => {
    if (!newCategory) return;

    await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCategory })
    });

    setNewCategory("");
    loadData();
  };

  // 🗑 DELETE CATEGORY
  const deleteCategory = async (id) => {
    await fetch(`/api/categories/${id}`, { method: "DELETE" });
    loadData();
  };

  // ✏️ UPDATE CATEGORY (🔥 FIXED)
  const updateCategory = async () => {
    if (!editName) return;

    await fetch(`/api/categories/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName })
    });

    setEditId(null);
    setEditName("");
    loadData();
  };

  return (
    <div className="documents">

      <h1>My Documents 📂</h1>

      {/* 📁 CATEGORY SECTION */}
      <div className="category-box">
        <h2>Manage Categories</h2>

        <div className="cat-input">
          <input
            placeholder="New Category"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button onClick={addCategory}>Add</button>
        </div>

        <div className="cat-list">
          {categories.map(c => (
            <div key={c.id} className="cat-item">

              {editId === c.id ? (
                <>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                  <button onClick={updateCategory}>Save</button>
                </>
              ) : (
                <>
                  <span>{c.name}</span>

                  <div>
                    <button onClick={() => {
                      setEditId(c.id);
                      setEditName(c.name);
                    }}>
                      Edit
                    </button>

                    <button onClick={() => deleteCategory(c.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* 📤 UPLOAD */}
      <div className="upload-card">
        <h2>Upload Document</h2>

        <div className="upload-grid">
          <input
            placeholder="Document Title"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <select
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Select Category</option>
            {categories.map(c => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>

          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        </div>

        <button className="upload-btn" onClick={handleUpload}>
          Upload Document
        </button>
      </div>

      {/* 📄 DOCUMENT LIST */}
      <div className="doc-list">

            {(q ? filteredDocs : docs).length === 0 ? (
              <p style={{ textAlign: "center" }}>No matching documents 😔</p>
            ) : (
              (q ? filteredDocs : docs).map(d => (
            <div key={d.id} className="doc-card">
              <div>
              <h3>{d.title}</h3>
              <p>{d.category}</p>
              </div>

              <div className="actions">
                <a href={d.file_path} target="_blank">View</a>
                <button onClick={() => handleDelete(d.id)}>Delete</button>
              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}