import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import CategoryNotice from "../components/Notice";
import { CATEGORIES, sanitizePhone, isValidPhone } from "../data/techItEasy";
import { useVolunteers } from "../hooks/useVolunteers";
import styles from "./VolunteersPage.module.css";

export default function VolunteersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [availableOnly, setAvailableOnly] = useState(false);

  const { volunteers, loading, error } = useVolunteers();

 const q = search.trim().toLowerCase();

const filtered = volunteers.filter((v) => {
    if (v.status !== "approved") return false;
    if (category && !v.skills.includes(category)) return false;
    if (availableOnly && !v.available) return false;
    if (q && !`${v.name} ${v.city}`.toLowerCase().includes(q)) return false;

    return true;
});

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    if (value) {
      setSearchParams({ category: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      <h1>Find a volunteer</h1>
      <p>Choose someone who can help with your technology problem.</p>

      <div className={styles.toolbar}>
        <div className={styles.toolbarField}>
          <label htmlFor="search">Search by name or city</label>
          <input
            id="search"
            type="search"
            placeholder="Search volunteers"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.toolbarField}>
          <label htmlFor="category">Problem category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
          />
          Available only
        </label>
      </div>

      {loading && <p>Loading volunteers...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="grid" aria-live="polite">
        {filtered.length > 0 ? (
          filtered.map((v) => {
            const cleanPhone = sanitizePhone(v.phone);
            const canCall = v.available && !v.demo && isValidPhone(cleanPhone);
            return (
              <article key={v.id}  className="card"
                 style={{ display: "flex", flexDirection: "column" }}
>
                <span className={styles.symbol} aria-hidden="true">
                  VOLUNTEER
                </span>
                <h3>{v.name}</h3>
                <p>
                  {v.city} · {v.availability}
                </p>
                <p>{v.skills.join(", ")}</p>
                <p className={v.available ? styles.available : styles.unavailable}>
                  {v.available ? "Available" : "Unavailable"}
                </p>
                <p>
                  {v.demo ? "Example number: +387 6X XXX XXX" : v.phone || "No number listed"}
                </p>
                <div style={{ marginTop: "auto", display: "flex" }}>
               {canCall ? ( <a className="button" href={`tel:${cleanPhone}`}>
                      Call volunteer
                       </a>
                    ) : (
               <button type="button" disabled>
               {v.demo ? "Demo profile - no real number" : "Currently unavailable"}
              </button>
                )}
              </div>
              </article>
            );
          })
        ) : (
          <p>No matching volunteers. Try another category or request a callback.</p>
        )}
      </div>

      <p>
        Can&apos;t find someone? <Link to="/request">Request a callback.</Link>
      </p>
      <CategoryNotice />
      <p className="muted">
        Demo profiles have no real phone numbers. Registered volunteers can display
        a consenting volunteer&apos;s number.
      </p>
    </>
  );
}