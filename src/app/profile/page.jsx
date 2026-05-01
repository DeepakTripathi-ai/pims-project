"use client";
import { useEffect, useState } from "react";
import "./style.css";

export default function Profile() {

  const [user, setUser] = useState({});

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    fetch("/api/user/me")
      .then(res => res.json())
      .then(data => {
        setUser(data);

        setForm({
          name: data.name,
          email: data.email,
          oldPassword: "",
          newPassword: "",
          confirmPassword: ""
        });
      });
  }, []);

  const handleUpdate = async () => {
    if (form.newPassword !== form.confirmPassword) {
      return alert("Password not match ❌");
    }

    const res = await fetch("/api/user/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Updated ✅");
      window.location.reload();
    } else {
      alert("Failed ❌");
    }
  };

  return (
    <div className="profile-container">
      <div className="card">

        <h2>My Profile</h2>

        <input
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <div className="password-box">
          <input
            type={showOld ? "text" : "password"}
            placeholder="Old Password"
            onChange={(e) =>
              setForm({ ...form, oldPassword: e.target.value })
            }
          />
          <span onClick={() => setShowOld(!showOld)}>👁</span>
        </div>

        <div className="password-box">
          <input
            type={showNew ? "text" : "password"}
            placeholder="New Password"
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
          />
          <span onClick={() => setShowNew(!showNew)}>👁</span>
        </div>

        <div className="password-box">
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />
          <span onClick={() => setShowConfirm(!showConfirm)}>👁</span>
        </div>

        <button onClick={handleUpdate}>Update Profile</button>

      </div>
    </div>
  );
}