"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import "./style.css"; // 🔥 CSS add

export default function Signout() {
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/signout", { method: "POST" })
      .then(() => {
        setTimeout(() => {
          router.push("/signin");
        }, 2500); // 🔥 animation time
      });
  }, []);

  return (
    <div className="logout-container">
      <div className="logout-card">

        <div className="spinner"></div>

        <h2>Logging you out...</h2>

        <p>Please wait a moment</p>

      </div>
    </div>
  );
}