import { useEffect, useState } from "react";
import { api, restoreSession } from "./api.js";
import AuthForm from "./components/AuthForm.jsx";
import EventForm from "./components/EventForm.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    api("/api/events")
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    restoreSession()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  function handleLogin(me) {
    setError("");
    setUser(me);
  }

  function handleUnauthorized() {
    setUser(null);
    setError("Your session expired. Please log in.");
  }

  function handleCreated(newEvent) {
    setEvents((prev) => [...prev, newEvent]);
  }

  async function handleLogout() {
    setError("");
    try {
      await api("/api/auth/logout", { method: "POST" });
      setUser(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      await api(`/api/events/${id}`, { method: "DELETE" });
      setEvents((prev) => prev.filter((event) => event.id !== id));
    } catch (err) {
      if (err.status === 401) return handleUnauthorized();
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Campus Events</h1>
      {user && (
        <header>
          <span>{user.email} ({user.role})</span>
          <button type="button" onClick={handleLogout}>Log out</button>
        </header>
      )}
      {checking && <p>Checking your session…</p>}
      {!checking && (user
        ? <EventForm onCreated={handleCreated} onUnauthorized={handleUnauthorized} />
        : <AuthForm onLogin={handleLogin} />)}

      {loading && <p>Loading events…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && events.length === 0 && <p>No events yet.</p>}
      <ul className="events">
        {events.map((event) => (
          <li key={event.id}>
            <span>
              <strong>{event.title}</strong><br />
              <small>{event.date} · {event.place}</small>
            </span>
            {user && (event.ownerId === user.id || user.role === "admin") && (
              <button type="button" onClick={() => handleDelete(event.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
      {user?.role === "admin" && <AdminPanel key={events.length} />}
    </main>
  );
}

export default App;
