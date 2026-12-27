import { useState } from "react";
import type { FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import SuccessView from "../components/SuccessView";
import { CATEGORIES, isValidPhone, sanitizePhone } from "../data/techItEasy";
import { getApplicant, db } from "../services/firebase";
import type { Availability } from "../types";

export default function VolunteerFormPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [availability, setAvailability] = useState<Availability>("Weekdays");
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

 const toggleSkill = (skillName: string) => {
    setSkills((prev) => {
        if (prev.includes(skillName)) {
            return prev.filter((item) => item !== skillName);
        }

        return [...prev, skillName];
    });
};

 const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setError("");

  if (!name.trim() || !email.trim() || !city.trim()) {
    setError("Please fill in your name, email and city.");
    return;
  }

  const cleanPhone = sanitizePhone(phone);
  if (!isValidPhone(phone) || !/^[+]?[0-9]{7,15}$/.test(cleanPhone)) {
    setError("Enter 7 to 15 digits with an optional + at the start.");
    return;
  }

  if (email.trim().length > 254) {
    setError("Please use an email address with at most 254 characters.");
    return;
  }

  if (skills.length === 0) {
    setError("Please choose at least one skill.");
    return;
  }

  if (!consent) {
    setError("Please agree to the public directory details before submitting.");
    return;
  }

  setSubmitting(true);

  try {
    const applicant = await getApplicant();

    await addDoc(collection(db, "volunteers"), {
      name: name.trim(),
      email: email.trim(),
      phone: cleanPhone,
      city: city.trim(),
      skills,
      availability,
      description: description.trim(),
      consent,
      available: true,
      status: "pending",
      ownerId: applicant.uid,
      createdAt: serverTimestamp(),
    });

    setSubmittedMessage(
      "Your application was saved successfully. Your profile will appear after approval."
    );

    setName("");
    setEmail("");
    setPhone("");
    setCity("");
    setSkills([]);
    setDescription("");
    setConsent(false);
  } catch {
    setError("Could not save your application. Check your connection or contact the site administrator.");
  } finally {
    setSubmitting(false);
  }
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
      <h1>Become a Volunteer</h1>
      <p>
        Share your knowledge and help others feel more confident with
        technology.
      </p>

      <form className="card form-card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="phone">Phone number (include country code)</label>
          <input
            id="phone"
            type="tel"
            placeholder="+387 ..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            maxLength={80}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>

        <fieldset>
          <legend>What can you help with?</legend>
          {CATEGORIES.map((c) => (
            <label key={c.name} className="check">
              <input
                type="checkbox"
                checked={skills.includes(c.name)}
                onChange={() => toggleSkill(c.name)}
              />
              {c.name}
            </label>
          ))}
        </fieldset>

        <div className="field">
          <label htmlFor="availability">Availability</label>
          <select
            id="availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value as Availability)}
          >
            <option value="Weekdays">Weekdays</option>
            <option value="Weekends">Weekends</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="description">
            Tell us about your experience (optional)
          </label>
          <textarea
            id="description"
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

       <label className="check">
         <input
              type="checkbox"
              checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              required
            />
             If approved, I agree to show my name, city, skills, availability and
             phone number in the public volunteer directory.
        </label>

        <p className="muted">
          Your volunteer profile will be stored online and displayed after
          administrator approval. Use fictional information during testing.
        </p>

        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit application"}
        </button>
      </form>
    </>
  );
}