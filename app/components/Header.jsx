import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Teacher &amp; Student Management</h1>
      <p className={styles.subtitle}>
        Browse teachers, view their students, and add new staff
      </p>
    </header>
  );
}
