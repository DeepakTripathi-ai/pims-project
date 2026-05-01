"use client";
import { useEffect, useState } from "react";
import "./style.css";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [docs, setDocs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState(null); // 🔥 EXPAND STATE

  useEffect(() => {
    fetch("/api/user/me").then(res => res.json()).then(setUser);
    fetch("/api/documents").then(res => res.json()).then(setDocs);
    fetch("/api/categories").then(res => res.json()).then(setCategories);
  }, []);

  const getDocsByCategory = (cat) =>
    docs.filter(d => d.category === cat.name);

  return (
    <div className="dashboard">
      <div className="container">

        <h1>Welcome {user?.name} 👋</h1>

        {/* 📊 STATS */}
        <div className="stats">
          <div className="stat-card">
            <h2>{docs.length}</h2>
            <p>Documents</p>
          </div>

          <div className="stat-card">
            <h2>{categories.length}</h2>
            <p>Categories</p>
          </div>
        </div>

        {/* 📂 GRID */}
        <div className={`grid ${activeCat ? "blur" : ""}`}>

          {categories.map(cat => {
            const catDocs = getDocsByCategory(cat);

            return (
              <div className="cat-card" key={cat.id}>
                <h3>{cat.name}</h3>

                {catDocs.length === 0 ? (
                  <div className="empty">
                    <p>No documents</p>
                    <button onClick={() => router.push("/documents")}>
                      Upload
                    </button>
                  </div>
                ) : (
                  <>
                    {catDocs.slice(0, 3).map(d => (
                      <div key={d.id} className="doc-item">
                        <span>{d.title}</span>
                        <a href={d.file_path} target="_blank">View</a>
                      </div>
                    ))}

                    {catDocs.length > 3 && (
                      <button onClick={() => setActiveCat(cat)}>
                        View More
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          })}

          {/* ➕ ADD */}
          <div
            className="cat-card add-card"
            onClick={() => router.push("/documents")}
          >
            <h1>+</h1>
            <p>Create Category</p>
          </div>

        </div>

        {/* 🔥 EXPANDED MODAL */}
        {activeCat && (
          <div className="overlay">

            <div className="expanded-card">

              <div className="header">
                <h2>{activeCat.name}</h2>
                <button onClick={() => setActiveCat(null)}>Close ✖</button>
              </div>

              <div className="scroll-area">
                {getDocsByCategory(activeCat).map(d => (
                  <div key={d.id} className="doc-item big">
                    <span>{d.title}</span>
                    <a href={d.file_path} target="_blank">View</a>
                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}