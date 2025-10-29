import { NextResponse } from "next/server";
import { localStudents } from "@/app/data/students";

export async function GET() {
  try {
    const res = await fetch("https://course.summitglobal.id/students");
    const data = await res.json();

    const allStudents = [
      ...(data?.body?.data || []),
      ...localStudents.map((s, i) => ({ id: `local-${i + 1}`, ...s })),
    ];

    return NextResponse.json({ body: { data: allStudents } });
  } catch (err) {
    console.error("GET Error:", err);
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const newStudent = {
      id: `local-${Date.now()}`,
      ...body,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    localStudents.push(newStudent);
    return NextResponse.json({ message: "Student added!", data: newStudent }, { status: 201 });
  } catch (err) {
    console.error("POST Error:", err);
    return NextResponse.json({ error: "Failed to add student" }, { status: 500 });
  }
}
