import React, { useState } from "react";

const fields = [
  ["userName", "Username", "text"],
  ["firstName", "First Name", "text"],
  ["lastName", "Last Name", "text"],
  ["email", "Email", "email"],
  ["password", "Password", "password"],
];

const Register = () => {
  const [form, setForm] = useState({ userName: "", firstName: "", lastName: "", email: "", password: "" });

  const register = async (e) => {
    e.preventDefault();
    const res = await fetch(window.location.origin + "/djangoapp/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    if (json.status) {
      sessionStorage.setItem("username", json.userName);
      window.location.href = window.location.origin;
    } else {
      alert("Registration failed: " + (json.error || "unknown error"));
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h1>Sign-up</h1>
      <form onSubmit={register}>
        {fields.map(([name, label, type]) => (
          <div key={name} style={{ marginBottom: 12 }}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              type={type}
              value={form[name]}
              onChange={(e) => setForm({ ...form, [name]: e.target.value })}
              style={{ display: "block", width: "100%" }}
              required
            />
          </div>
        ))}
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
