import styles from "./TeacherCard.module.css";

// Cycles through 5 accent colours for teacher avatars
const ACCENT_COLORS = [
  "var(--clr-accent-1)",
  "var(--clr-accent-2)",
  "var(--clr-accent-3)",
  "var(--clr-accent-4)",
  "var(--clr-accent-5)",
];

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function TeacherCard({ teacher, onViewStudents }) {
  const avatarColor = ACCENT_COLORS[(teacher.id - 1) % ACCENT_COLORS.length];

  return (
    <div className={styles.card}>
      <div className={styles.avatar} style={{ background: avatarColor }}>
        {getInitials(teacher.name)}
      </div>

      <div className={styles.info}>
        <p className={styles.name}>{teacher.name}</p>
        <p className={styles.subject}>{teacher.subject}</p>
        <p className={styles.email}>{teacher.email}</p>
      </div>

      <button
        className={styles.viewBtn}
        onClick={() => onViewStudents(teacher)}
      >
        Students
      </button>
    </div>
  );
}
