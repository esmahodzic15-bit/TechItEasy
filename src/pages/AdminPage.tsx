import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import type { User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";

import {
  db,
  signInAdmin,
  signOutAdmin,
  subscribeToAuth,
} from "../services/firebase";

import {
  removeVolunteer,
  setVolunteerStatus,
  subscribeToApplications,
  type AdminVolunteer,
  type VolunteerStatus,
} from "../hooks/useVolunteers";

export default function AdminPage() {
  const [user, setUser] =
    useState<User | null | undefined>(undefined);

  useEffect(() => subscribeToAuth(setUser), []);

  if (user === undefined) {
    return <p role="status">Checking your session...</p>;
  }

  if (!user || user.isAnonymous) {
    return <AdminLogin />;
  }

  return <AdminAccess key={user.uid} user={user} />;
}

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSigningIn(true);
    setError("");

    try {
      await signInAdmin(email, password);
    } catch {
      setError(
        "Could not sign in. Check your email and password."
      );
    } finally {
      setPassword("");
      setSigningIn(false);
    }
  }

  return (
    <section className="card form-card">
      <h1>Admin sign in</h1>

      <p className="muted">
        Sign in to review volunteer applications.
      </p>

      <form onSubmit={handleLogin}>
        <div className="field">
          <label htmlFor="admin-email">Email</label>

          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="admin-password">Password</label>

          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && (
          <p role="alert" className="error-text">
            {error}
          </p>
        )}

        <button type="submit" disabled={signingIn}>
          {signingIn ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}

function AdminAccess({ user }: { user: User }) {
  const [access, setAccess] = useState<
    "checking" | "allowed" | "denied" | "error"
  >("checking");

  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    return onSnapshot(
      doc(db, "admins", user.uid),
      { includeMetadataChanges: true },

      (snap) => {
        if (
          snap.metadata.fromCache ||
          snap.metadata.hasPendingWrites
        ) {
          setAccess("checking");
          return;
        }

        setAccess(
          snap.exists() && snap.data().active === true
            ? "allowed"
            : "denied"
        );
      },

      () => setAccess("error")
    );
  }, [user.uid]);

  async function handleSignOut() {
    setLogoutError("");

    try {
      await signOutAdmin();
    } catch {
      setLogoutError("Could not sign out. Please try again.");
    }
  }

  return (
    <section style={{ overflowWrap: "anywhere" }}>
      <div
        className="actions"
        style={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1>Volunteer approvals</h1>

          <p className="muted small">
            Signed in as {user.email}
          </p>
        </div>

        <button
          className="secondary"
          type="button"
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </div>

      {logoutError && (
        <p className="error-text" role="alert">
          {logoutError}
        </p>
      )}

      {access === "checking" && (
        <p role="status">Checking admin access...</p>
      )}

      {access === "denied" && (
        <p role="alert" className="error-text">
          This account does not have admin access.
        </p>
      )}

      {access === "error" && (
        <p role="alert" className="error-text">
          Cannot verify admin access. Check your
          connection and Firestore rules, then refresh.
        </p>
      )}

      {access === "allowed" && <Applications />}
    </section>
  );
}

const tabs = [
  "pending",
  "approved",
  "rejected",
  "all",
] as const;

function Applications() {
  const [volunteers, setVolunteers] =
    useState<AdminVolunteer[]>([]);

  const [filter, setFilter] =
    useState<VolunteerStatus | "all">("pending");

  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(
    () =>
      subscribeToApplications(
        (rows) => {
          setVolunteers(rows);
          setLoading(false);
        },

        () => {
          setVolunteers([]);
          setLoading(false);
          setError(
            "Could not load applications. Check your access and refresh."
          );
        }
      ),
    []
  );

  async function handleAction(
    v: AdminVolunteer,
    action: "approved" | "rejected" | "delete"
  ) {
    if (busyId !== null) return;

    if (
      action === "delete" &&
      !window.confirm(
        "Permanently delete the application and directory profile for " +
          v.name +
          "?"
      )
    ) {
      return;
    }

    setBusyId(v.id);
    setError("");
    setNotice("");

    try {
      if (action === "delete") {
        await removeVolunteer(v.id);
        setNotice("Application deleted.");
      } else {
        await setVolunteerStatus(v, action);

        setNotice(
          action === "approved"
            ? "Volunteer approved and listed in the directory."
            : "Application rejected and removed from the directory."
        );
      }
    } catch {
      setError(
        "Could not save the change. Check the application and Firestore rules."
      );
    } finally {
      setBusyId(null);
    }
  }

  const visible = volunteers.filter(
    (v) => filter === "all" || v.status === filter
  );

  return (
    <>
      <div
        className="actions"
        role="group"
        aria-label="Filter applications"
        style={{ marginBottom: 20 }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={filter === tab}
            className={filter === tab ? "" : "secondary"}
            onClick={() => setFilter(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      {notice && <p role="status">{notice}</p>}

      {loading ? (
        <p role="status">Loading applications...</p>
      ) : visible.length === 0 ? (
        !error && (
          <p className="card">
            No {filter === "all" ? "" : filter} applications
            right now.
          </p>
        )
      ) : (
        <div className="grid">
          {visible.map((v) => (
            <article key={v.id} className="card">
              <h2 style={{ marginTop: 0 }}>
                {v.name || "Unnamed application"}
              </h2>

              <p>
                Status: <strong>{v.status}</strong>
              </p>

              {v.email && (
                <p className="small">Email: {v.email}</p>
              )}

              {v.phone && (
                <p className="small">Phone: {v.phone}</p>
              )}

              {v.city && (
                <p className="small">City: {v.city}</p>
              )}

              {v.availability && (
                <p className="small">
                  Availability: {v.availability}
                </p>
              )}

              {v.skills.length > 0 && (
                <p className="small">
                  Skills: {v.skills.join(", ")}
                </p>
              )}

              {v.description && (
                <p className="small">
                  Experience: {v.description}
                </p>
              )}

              {!v.consent && (
                <p className="error-text">
                  No consent recorded. Do not publish.
                </p>
              )}

              <div className="actions">
                <button
                  type="button"
                  disabled={busyId !== null || !v.consent}
                  onClick={() => handleAction(v, "approved")}
                >
                  {v.status === "approved"
                    ? "Republish"
                    : "Approve"}
                </button>

                {v.status !== "rejected" && (
                  <button
                    type="button"
                    className="secondary"
                    disabled={busyId !== null}
                    onClick={() => handleAction(v, "rejected")}
                  >
                    Reject
                  </button>
                )}

                <button
                  type="button"
                  className="secondary"
                  disabled={busyId !== null}
                  onClick={() => handleAction(v, "delete")}
                >
                  Delete
                </button>
              </div>

              {busyId === v.id && (
                <p role="status">Saving...</p>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}