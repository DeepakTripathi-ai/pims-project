"use client";
import { useState } from "react";
import "./style.css";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({
    title: "",
    category: ""
  });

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
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: form.title,
        category: form.category,
        file_path: result.path
      })
    });

    alert("Uploaded");
  };

  return (
    <div className="upload">
      <h2>Upload Document</h2>

      <input placeholder="Title"
        onChange={(e) => setForm({ ...form, title: e.target.value })} />

      <input placeholder="Category"
        onChange={(e) => setForm({ ...form, category: e.target.value })} />

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}