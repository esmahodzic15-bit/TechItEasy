import Notice from "../components/Notice";

export default function AboutPage() {
  return (
    <>
      <h1>About TechItEasy</h1>
      <div className="card">
        <h2>Our mission</h2>
        <p>
          TechItEasy connects people struggling with technology with volunteers who can help them navigate it with confidence.
        </p>
        <h2>Our values</h2>
        <p>Patience, accessibility, community and safety.</p>
        <h2>About this project</h2>
        <p>
          This student project uses React, TypeScript, CSS Modules, Firebase
          Authentication, Cloud Firestore and Firebase Hosting. Volunteer
          applications are stored online and displayed after administrator
          approval. Callback requests are stored locally.
        </p>
      </div>
      <Notice />
    </>
  );
}