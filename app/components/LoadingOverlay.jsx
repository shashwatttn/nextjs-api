import styles from "./LoadingOverlay.module.css";

export default function LoadingOverlay() {
  return (
    <div className={styles.overlay}>
      <div className={styles.box}>
        <div className={styles.spinner} />
        <span className={styles.label}>Loading…</span>
      </div>
    </div>
  );
}
