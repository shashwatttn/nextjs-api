// lib/data.js
import fs from 'fs';
import path from 'path';

const teachersPath = path.join(process.cwd(), 'data', 'teachers.json');
const studentsPath = path.join(process.cwd(), 'data', 'students.json');

export function readTeachers() {
  const data = fs.readFileSync(teachersPath, 'utf8');
  return JSON.parse(data);
}

export function writeTeachers(teachers) {
  fs.writeFileSync(teachersPath, JSON.stringify(teachers, null, 2));
}

export function readStudents() {
  const data = fs.readFileSync(studentsPath, 'utf8');
  return JSON.parse(data);
}