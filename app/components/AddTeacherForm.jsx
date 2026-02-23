import { useState } from "react";
import styles from "./AddTeacherForm.module.css";

const EMPTY = { name: "", subject: "", email: "" };

export default function AddTeacherForm({ onTeacherAdded }) {
  const [form, setForm] = useState(EMPTY);

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.subject || !form.email) return;

    const res = await fetch("/api/teachers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      const added = await res.json();
      onTeacherAdded(added);
      setForm(EMPTY);
      alert("✅ Teacher added successfully!");
    } else {
      alert("❌ Failed to add teacher");
    }
  };

  return (
    <div className={styles.panel}>
      <h2 className={styles.panelTitle}>Add New Teacher</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label}>Full Name</label>
          <input
            className={styles.input}
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Ms. Sarah Patel"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Subject</label>
          <input
            className={styles.input}
            type="text"
            value={form.subject}
            onChange={set("subject")}
            placeholder="e.g. Computer Science"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input
            className={styles.input}
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="teacher@school.edu"
            required
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          Add Teacher
        </button>
      </form>
    </div>
  );
}
