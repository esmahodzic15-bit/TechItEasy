import { Link, NavLink, Outlet } from "react-router";
import { useFontSize } from "../contexts/FontSizeContext";
import styles from "./Layout.module.css";

export default function Layout() {
  const { size, storageAvailable, increase, decrease } = useFontSize();

  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>

      <header className={styles.header}>
        <Link className={styles.brand} to="/">
          TechItEasy
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/help">Get help</NavLink>
          <NavLink to="/volunteer">Volunteer</NavLink>
          <NavLink to="/tutorials">Tutorials</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>

       <div className={styles.sizes} style={{ flexWrap: "wrap", gap: "20px" }}>

       <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
       <button type="button" onClick={decrease} disabled={size <= 16}>
         −
       </button>
        Decrease text
       </label>

     <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
       <button type="button" onClick={increase} disabled={size >= 26}>
         +
       </button>
      Increase text
     </label>

     </div>
      </header>

      <main id="main" className={styles.main} tabIndex={-1}>
        {!storageAvailable && (
          <p className={styles.storageWarning}>
            Browser storage is unavailable. Changes may not persist.
          </p>
        )}
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <strong>TechItEasy</strong>
        <p>Friendly people. Simple solutions.</p>
        <Link to="/admin">Demo administration</Link>
        <p className="small">Student prototype · Not an emergency service</p>
      </footer>
    </>
  );
}