import { useEffect, useState } from "react";
import { api } from "../api.js";

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/admin/users")
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h2>Accounts</h2>
      {loading && <p>Loading accounts…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && (
        <table>
          <thead><tr><th>Email</th><th>Role</th><th>Events</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}><td>{user.email}</td><td>{user.role}</td><td>{user.eventCount}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default AdminPanel;
