import { useState } from "react";
import { api } from "../api.js";

function EventForm({ onCreated, onUnauthorized }) {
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
      const newEvent = await api("/api/events", { method: "POST", body: { title, date, place } });
      onCreated(newEvent);
      setTitle("");
      setDate("");
      setPlace("");
    } catch (err) {
      if (err.status === 401) return onUnauthorized();
      setErrors(err.details ?? { form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add an event</h2>
      <label>Title
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}
      <label>Date
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </label>
      {errors.date && <p className="error">{errors.date}</p>}
      <label>Place
        <input value={place} onChange={(event) => setPlace(event.target.value)} />
      </label>
      {errors.place && <p className="error">{errors.place}</p>}
      {errors.form && <p className="error" role="alert">{errors.form}</p>}
      <button type="submit" disabled={submitting}>{submitting ? "Adding…" : "Add"}</button>
    </form>
  );
}

export default EventForm;
