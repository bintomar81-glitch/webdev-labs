import { useState } from "react";
import { api } from "../api.js";

function AuthForm({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "register") {
        await api("/api/auth/register", { method: "POST", body: { email, password } });
      }
      await api("/api/auth/login", { method: "POST", body: { email, password } });
      const user = await api("/api/auth/me");
      onLogin(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function changeMode() {
    setMode(mode === "login" ? "register" : "login");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{mode === "login" ? "Log in to add events" : "Create an account"}</h2>
      <label>Email
        <input type="email" autoComplete="email" value={email}
          onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label>Password
        <input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password} onChange={(event) => setPassword(event.target.value)} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? "Please wait…" : mode === "login" ? "Log in" : "Register"}
      </button>
      <button type="button" onClick={changeMode} disabled={submitting}>
        {mode === "login" ? "No account? Register" : "Already registered? Log in"}
      </button>
    </form>
  );
}

export default AuthForm;
