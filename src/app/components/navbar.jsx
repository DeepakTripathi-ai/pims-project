"use client";
import Link from "next/link";
import "./navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">

      {/* 🔥 LOGO */}
      <div className="logo-box">
        <img src="/uploads/pims.png" alt="PIMS Logo" />
      </div>

      <nav>

        <Link href="/dashboard">📊 DASHBOARD</Link>

        <Link href="/documents">📂 DOCUMENTS</Link>

        <Link href="/profile">👤 PROFILE</Link>

        <Link href="/">📌 ABOUT</Link>

        <Link href="/signin">🔐 LOGIN</Link>

        <Link href="/signup">📝 SIGNUP</Link>

        <Link href="/signout">🚪 LOGOUT</Link>

      </nav>

    </div>
  );
}