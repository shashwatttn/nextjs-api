// app/page.jsx
"use client";

import { useState } from "react";
import Header from "./components/Header";
import ActionButtons from "./components/ActionButtons";
import TeacherList from "./components/TeacherList";
import AddTeacherForm from "./components/AddTeacherForm";
import StudentTable from "./components/StudentTable";
import LoadingOverlay from "./components/LoadingOverlay";

// Column definitions for the student tables
const BASE_COLS = [
  { key: "id", label: "ID", cellClass: "idCell" },
  { key: "name", label: "Name", cellClass: "nameCell" },
  { key: "age", label: "Age" },
  {
    key: "grade",
    label: "Grade",
    cellClass: "gradeCell",
    render: (v) => <span>{v}</span>,
  },
];
const ALL_COLS = [
  ...BASE_COLS,
  { key: "teacherId", label: "Teacher ID", cellClass: "monoCell" },
];

export default function Home() {
  const [teachers, setTeachers] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [teacherStudents, setTeacherStudents] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTeachers = async () => {
    setLoading(true);
    const res = await fetch("/api/teachers");
    setTeachers(await res.json());
    setLoading(false);
  };

  const fetchAllStudents = async () => {
    setLoading(true);
    const res = await fetch("/api/students");
    setAllStudents(await res.json());
    setLoading(false);
  };

  const fetchTeacherStudents = async (teacherId, teacher) => {
    setLoading(true);
    const res = await fetch(`/api/students/${teacherId}`);
    setTeacherStudents(await res.json());
    setSelectedTeacher(teacher);
    setLoading(false);
  };

  const closeTeacherStudents = () => {
    setSelectedTeacher(null);
    setTeacherStudents([]);
  };

  return (
    <div
      style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem 4rem" }}
    >
      <Header />
      <ActionButtons
        onLoadTeachers={fetchTeachers}
        onLoadStudents={fetchAllStudents}
      />

      {/* Two-column main grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "1.25rem",
          marginBottom: "1.25rem",
        }}
      >
        <TeacherList
          teachers={teachers}
          onViewStudents={fetchTeacherStudents}
        />
        <AddTeacherForm
          onTeacherAdded={(added) => setTeachers((prev) => [...prev, added])}
        />
      </div>

      {/* Full-width panels that appear on demand */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {selectedTeacher && (
          <StudentTable
            title={`${selectedTeacher.name}'s Students`}
            subtitle={selectedTeacher.subject}
            students={teacherStudents}
            columns={BASE_COLS}
            onClose={closeTeacherStudents}
          />
        )}
        {allStudents.length > 0 && (
          <StudentTable
            title="All Students"
            subtitle={`${allStudents.length} records`}
            students={allStudents}
            columns={ALL_COLS}
          />
        )}
      </div>

      {loading && <LoadingOverlay />}
    </div>
  );
}
