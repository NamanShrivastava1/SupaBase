import { useState } from "react";
import { supabase } from "./supabase.js";
import "./AuthModal.css";

export default function AuthModal({ mode, flavors, onClose }) {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [favorite, setFavorite] = useState(flavors[0].name);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = isRegister
      ? await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name, favorite },
            emailRedirectTo: window.location.origin,
          },
        })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) setMessage(error.message);
    else if (data.session) onClose();
    else setMessage("Check your email to confirm your account, then log in.");
  }

  return (
    <div className="auth-backdrop">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>{isRegister ? "Register" : "Log in"}</h2>
        {isRegister && (
          <input
            placeholder="Name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          minLength={6}
          onChange={(e) => setPassword(e.target.value)}
        />
        {isRegister && (
          <select
            aria-label="Favorite flavor"
            value={favorite}
            onChange={(e) => setFavorite(e.target.value)}
          >
            {flavors.map((f) => (
              <option key={f.name}>{f.name}</option>
            ))}
          </select>
        )}
        {message && <p role="status">{message}</p>}
        <button className="btn btn-solid" disabled={loading}>
          {loading ? "Please wait…" : isRegister ? "Create account" : "Log in"}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
}
