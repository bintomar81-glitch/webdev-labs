import { useState } from "react";

function EventForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, date, place })
      });
      const data = await res.json();

      if (!res.ok) {
        setErrors(data.error.details ?? { form: data.error.message });
        return;
      }

      onCreated(data);
      setTitle("");
      setDate("");
      setPlace("");
    } catch {
      setErrors({ form: "Cannot reach the server." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add an event</h2>
      <label>
        Title
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}

      <label>
        Date
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </label>
      {errors.date && <p className="error">{errors.date}</p>}

      <label>
        Place
        <input value={place} onChange={(event) => setPlace(event.target.value)} />
      </label>
      {errors.place && <p className="error">{errors.place}</p>}
      {errors.form && <p className="error" role="alert">{errors.form}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? "Adding…" : "Add"}
      </button>
    </form>
  );
}

export default EventForm;
