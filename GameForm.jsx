import { useState } from "react";
import { STATUSES } from "../utils/games";

const EMPTY_GAME = {
  title: "",
  genre: "",
  platform: "",
  status: "Backlog",
  rating: "",
  year: "",
  description: "",
  image: ""
};

// Turns a saved game into form values (inputs need strings, not null)
function toFormValues(game) {
  return Object.fromEntries(
    Object.entries(EMPTY_GAME).map(([key, empty]) => [key, String(game?.[key] ?? empty)])
  );
}

// One form for both "Add" and "Edit"
function GameForm({ heading, submitLabel, initialGame, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(initialGame));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const maxYear = new Date().getFullYear() + 5;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!values.title.trim()) {
      setError("Title is required");
      return;
    }

    setSaving(true);
    setError("");

    try {
      // The parent closes the form after a successful save
      await onSubmit({
        ...values,
        rating: values.rating === "" ? null : Number(values.rating),
        year: values.year === "" ? null : Number(values.year)
      });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="game-form" onSubmit={handleSubmit}>
      <h2>{heading}</h2>

      <label>
        Title *
        <input name="title" value={values.title} onChange={handleChange} maxLength={100} required />
      </label>

      <div className="form-row">
        <label>
          Genre
          <input name="genre" value={values.genre} onChange={handleChange} maxLength={50} />
        </label>
        <label>
          Platform
          <input name="platform" value={values.platform} onChange={handleChange} maxLength={50} />
        </label>
      </div>

      <div className="form-row">
        <label>
          Status
          <select name="status" value={values.status} onChange={handleChange}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </label>
        <label>
          Rating (0-10)
          <input name="rating" type="number" min="0" max="10" step="0.1" value={values.rating} onChange={handleChange} />
        </label>
        <label>
          Release Year
          <input name="year" type="number" min="1950" max={maxYear} step="1" value={values.year} onChange={handleChange} />
        </label>
      </div>

      <label>
        Image URL (optional)
        <input name="image" type="url" placeholder="https://..." value={values.image} onChange={handleChange} maxLength={500} />
      </label>

      <label>
        Description
        <textarea name="description" rows="3" value={values.description} onChange={handleChange} maxLength={1000} />
      </label>

      {error && <p className="message error" role="alert">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>
      <button type="button" className="secondary" onClick={onCancel} disabled={saving}>
        Cancel
      </button>
    </form>
  );
}

export default GameForm;
