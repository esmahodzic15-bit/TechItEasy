import { Link } from "react-router";
import CategoryGrid from "../components/CategoryGrid";
import Notice from "../components/Notice";

type HomePageProps = {
  mode?: "home" | "help";
};

export default function HomePage({ mode = "home" }: HomePageProps) {
  if (mode === "help") {
    return (
      <>
        <h1>How can we help you?</h1>
        <p>Choose the type of problem you are experiencing.</p>
        <CategoryGrid />
        <div className="actions">
          <Link className="button secondary" to="/volunteers">
            Show all volunteers
          </Link>
          <Link className="button" to="/request">
            Request a callback
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="hero">
        <span className="eyebrow">Support for people with limited digital literacy</span>
        <h1>Technology made easier.</h1>
        <p style={{ maxWidth: 620, margin: "0 auto 24px" }}>
          Need help with your phone, computer or internet? Find a friendly volunteer
          who can guide you, one step at a time.
        </p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link className="button" to="/help">
            I need help
          </Link>
          <Link className="button secondary" to="/volunteer">
            Become a volunteer
          </Link>
        </div>
      </section>

      <h2>What do you need help with?</h2>
      <CategoryGrid />

      <h2>How it works</h2>
      <div className="grid">
        <article className="card">
          <h3>1. Choose a problem</h3>
          <p>Tell us what you need help with.</p>
        </article>
        <article className="card">
          <h3>2. Find a volunteer</h3>
          <p>Choose someone with the right skills.</p>
        </article>
        <article className="card">
          <h3>3. Get support</h3>
          <p>Call the volunteer or request a callback.</p>
        </article>
      </div>

      <Notice />
    </>
  );
}