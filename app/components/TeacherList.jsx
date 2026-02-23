import styles from "./TeacherList.module.css";
import TeacherCard from "./TeacherCard";

export default function TeacherList({ teachers, onViewStudents }) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>
          Teachers
          <span className={styles.count}>{teachers.length}</span>
        </h2>
      </div>

      {teachers.length === 0 ? (
        <p className={styles.empty}>Click "Load Teachers" to get started</p>
      ) : (
        <div className={styles.list}>
          {teachers.map((t) => (
            <TeacherCard
              key={t.id}
              teacher={t}
              onViewStudents={(teacher) => onViewStudents(t.id, teacher)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
