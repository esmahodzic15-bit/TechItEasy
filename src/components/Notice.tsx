import styles from "./Notice.module.css";

export default function Notice() {
  return (
    <div className={styles.notice} role="note">
      <strong>Stay safe:</strong> Never share passwords, banking information or
      verification codes with a volunteer.
    </div>
  );
}