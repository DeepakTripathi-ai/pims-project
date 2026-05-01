"use client";
import { useState } from "react";
import "./style.css";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [show, setShow] = useState(false);

  // 🔥 FIX: proper form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 Step 1: Signup
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      alert("Signup failed");
      return;
    }

    // 🔥 Step 2: Auto Login (important for browser save)
    const loginRes = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.email,
        password: form.password
      }),
    });

    if (loginRes.ok) {
      router.push("/dashboard");
    } else {
      router.push("/signin");
    }
  };

  // 📧 gmail auto complete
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
        <h2>Signup</h2>

        {/* 🔥 IMPORTANT */}
        <form autoComplete="on" onSubmit={handleSubmit}>
          
          <input
            name="name"
            placeholder="Name"
            autoComplete="name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            name="username"              // 🔥 important
            placeholder="Email"
            autoComplete="username"
            onChange={(e) => handleEmail(e.target.value)}
          />

          <div className="password-box">
            <input
              name="password"
              type={show ? "text" : "password"}
              placeholder="Password"
              autoComplete="new-password" // 🔥 signup ke liye correct
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            <span onClick={() => setShow(!show)}>
              {show ? "🙈" : "👁"}
            </span>
          </div>

          {/* 🔥 CHANGE */}
          <button type="submit">
            Signup
          </button>

        </form>
      </div>
    </div>
  );
}