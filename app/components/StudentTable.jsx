import styles from "./StudentTable.module.css";

export default function StudentTable({
  title,
  subtitle,
  students,
  columns,
  onClose,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {onClose && (
          <button className={styles.closeBtn} onClick={onClose} title="Close">
            ✕
          </button>
        )}
      </div>

      {students.length === 0 ? (
        <p className={styles.empty}>No students found</p>
      ) : (
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  {columns.map((col) => (
                    <td key={col.key} className={styles[col.cellClass]}>
                      {col.render ? col.render(s[col.key]) : s[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
