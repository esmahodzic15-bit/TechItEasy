import { useState } from "react";
import type { FormEvent } from "react";
import SuccessView from "../components/SuccessView";
import { CATEGORIES, isValidPhone, sanitizePhone } from "../data/techItEasy";
import type { CallbackRequest } from "../types";

const STORAGE_KEY = "techfriend-requests";

function readRequests(): CallbackRequest[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) {
            return [];
        }

        const parsed = JSON.parse(raw) as CallbackRequest[];

        if (Array.isArray(parsed)) {
            return parsed;
        }

        return [];
    } catch {
        return [];
    }
}

export default function RequestCallbackPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [problem, setProblem] = useState("");
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(false);

  const [error, setError] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !problem || !description.trim()) {
      setError("Please fill in your name, category and problem description.");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!consent) {
      setError("Please confirm that you agree to be contacted.");
      return;
    }

    const nextEntry: CallbackRequest = {
      id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
      name: name.trim(),
      phone: sanitizePhone(phone),
      problem,
      description: description.trim(),
      done: false,
    };

    try {
      const updated = [...readRequests(), nextEntry];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      setError("Unable to save in this browser.");
      return;
    }

    setSubmittedMessage(
      "Your callback request was saved locally. No real callback will be sent."
    );
    setName("");
    setPhone("");
    setProblem("");
    setDescription("");
    setConsent(false);
  };

  if (submittedMessage) {
    return (
      <SuccessView
        message={submittedMessage}
        onReset={() => setSubmittedMessage("")}
      />
    );
  }

  return (
    <>
      <h1>Request a callback</h1>
      <p>Leave your details and tell us about the problem.</p>

      <form className="card form-card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="req-name">Your name</label>
          <input
            id="req-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="req-phone">Phone number (include country code)</label>
          <input
            id="req-phone"
            type="tel"
            placeholder="+387 ..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="problem">Problem category</label>
          <select
            id="problem"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            required
          >
            <option value="">Choose a category</option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="description">Describe your problem</label>
          <textarea
            id="description"
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            required
          />
          I agree to be contacted about this request.
        </label>

        <p className="muted">
          Demo only: no callback is actually sent. Use fictional details.
        </p>

        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}

        <button type="submit">Submit request</button>
      </form>
    </>
  );
}