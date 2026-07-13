import { useState } from "react";
import "./PostForm.css";

const INITIAL_STATE = { title: "", body: "" };

/**
 * Controlled form for creating a post.
 * Uses a single state object + a single onChange handler for both fields.
 */
function PostForm({ onSubmit, submitLabel = "Add Post" }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [validationError, setValidationError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.body.trim()) {
      setValidationError("Both Title and Body are required.");
      return;
    }

    setValidationError("");
    setSubmitting(true);

    try {
      await onSubmit(formData);
      setFormData(INITIAL_STATE);
    } catch (err) {
      setValidationError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter post title"
        />
      </div>

      <div className="form-field">
        <label htmlFor="body">Body</label>
        <textarea
          id="body"
          name="body"
          rows={4}
          value={formData.body}
          onChange={handleChange}
          placeholder="Enter post body"
        />
      </div>

      {validationError && <p className="form-error">{validationError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}

export default PostForm;
