import styles from "./ActionButtons.module.css";

export default function ActionButtons({ onLoadTeachers, onLoadStudents }) {
  return (
    <div className={styles.bar}>
      <button
        className={`${styles.btn} ${styles.teachers}`}
        onClick={onLoadTeachers}
      >
        👩‍🏫 Load Teachers
      </button>
      <button
        className={`${styles.btn} ${styles.students}`}
        onClick={onLoadStudents}
      >
        🎓 Load Students
      </button>
    </div>
  );
}
