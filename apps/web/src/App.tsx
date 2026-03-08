import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:4000";

type User = { email: string } | null;

function LoginPage({ onLogin }: { onLogin: (user: User) => void }) {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      onLogin({ email });
      navigate("/intranet");
    } catch (err) {
      console.error(err);
      setError("Network error");
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h1 style={{ marginBottom: 16 }}>Login</h1>
      <p style={{ marginBottom: 16 }}>Use email <b>test@example.com</b> and password <b>password123</b>.</p>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>
            Email<br />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            Password<br />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            />
          </label>
        </div>
        {error && <div style={{ color: "red", marginBottom: 12 }}>{error}</div>}
        <button type="submit" style={{ padding: "8px 16px" }}>Login</button>
      </form>
    </div>
  );
}

function IntranetPage({ user, onLogout }: { user: User; onLogout: () => void }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Intranet Home</h1>
      <p>You are logged in as <b>{user.email}</b>.</p>
      <p>This is a dummy protected page. Later we'll add documents, AI, etc.</p>
      <button onClick={onLogout} style={{ marginTop: 16, padding: "6px 12px" }}>
        Logout
      </button>
    </div>
  );
}

function App() {
  const [user, setUser] = useState<User>(null);

  function handleLogout() {
    setUser(null);
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={setUser} />} />
      <Route path="/intranet" element={<IntranetPage user={user} onLogout={handleLogout} />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
