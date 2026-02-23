// app/api/students/[teacherId]/route.js
import { NextResponse } from 'next/server';
import { readStudents } from '../../../../lib/data';

export async function GET(request, { params }) {
  try {
    const teacherId = parseInt(params.teacherId);
    const students = readStudents();
    const filtered = students.filter(s => s.teacherId === teacherId);
    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
  }
}