// app/api/teachers/route.js
import { NextResponse } from 'next/server';
import { readTeachers, writeTeachers } from '../../../lib/data';

export async function GET() {
  try {
    const teachers = readTeachers();
    return NextResponse.json(teachers);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch teachers' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const newTeacher = await request.json();
    const teachers = readTeachers();

    const maxId = teachers.length ? Math.max(...teachers.map(t => t.id)) : 0;
    newTeacher.id = maxId + 1;

    teachers.push(newTeacher);
    writeTeachers(teachers);

    return NextResponse.json(newTeacher, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add teacher' }, { status: 500 });
  }
}