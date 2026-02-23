// app/api/students/route.js
import { NextResponse } from 'next/server';
import { readStudents } from '../../../lib/data';

export async function GET() {
  try {
    const students = readStudents();
    return NextResponse.json(students);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
  }
}