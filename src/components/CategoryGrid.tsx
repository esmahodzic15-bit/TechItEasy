import { Link } from "react-router";
import { CATEGORIES } from "../data/techItEasy";
import styles from "./CategoryGrid.module.css";

export default function CategoryGrid() {
  return (
    <div className="grid">
      {CATEGORIES.map((category) => (
        <Link
          key={category.name}
          to={`/volunteers?category=${encodeURIComponent(category.name)}`}
          className={`card ${styles.categoryCard}`}
        >
          <span className={styles.symbol} aria-hidden="true">
            {category.icon}
          </span>
          <h3>{category.name}</h3>
          <span className="muted">{category.description}</span>
        </Link>
      ))}
    </div>
  );
}