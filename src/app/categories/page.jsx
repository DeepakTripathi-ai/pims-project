"use client";
import { useEffect, useState } from "react";
import "./style.css";

export default function Categories() {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");

  const fetchData = async () => {
    const res = await fetch("/api/categories");
    const data = await res.json();
    setList(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const add = async () => {
    await fetch("/api/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    setName("");
    fetchData();
  };

  return (
    <div className="cat">
      <h2>Categories</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={add}>Add</button>

      {list.map(c => (
        <p key={c.id}>{c.name}</p>
      ))}
    </div>
  );
}