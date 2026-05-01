"use client";
import { useState } from "react";
import "./style.css";
import { useRouter } from "next/navigation";

export default function Signin() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [show, setShow] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // 🔥 important

    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/dashboard");
    } else {
      alert("Login failed");
    }
  };

  const handleEmail = (value) => {
    if (value.includes("@") && !value.includes("@gmail.com")) {
      setForm({ ...form, email: value + "gmail.com" });
    } else {
      setForm({ ...form, email: value });
    }
  };

  return (
    <div className="auth-container">
      <div className="card">
        <h2>Login</h2>

        {/* 🔥 CHANGE */}
        <form autoComplete="on" onSubmit={handleSubmit}>
          <input
            name="username"  // 🔥 important
            placeholder="Email"
            autoComplete="username"
            onChange={(e) => handleEmail(e.target.value)}
          />

          <div className="password-box">
            <input
              name="password"
              type={show ? "text" : "password"}
              placeholder="Password"
              autoComplete="current-password"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            <span onClick={() => setShow(!show)}>
              {show ? "🙈" : "👁"}
            </span>
          </div>

          {/* 🔥 MOST IMPORTANT */}
          <button type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}