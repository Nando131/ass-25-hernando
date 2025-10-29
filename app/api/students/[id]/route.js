import { NextResponse } from "next/server";
import { localStudents } from "@/app/data/students";

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();

    const index = localStudents.findIndex((s) => s.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    localStudents[index] = { ...localStudents[index], ...body };
    return NextResponse.json({ message: "Student updated!", data: localStudents[index] });
  } catch (err) {
    console.error("PUT Error:", err);
    return NextResponse.json({ error: "Failed to update student" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    const index = localStudents.findIndex((s) => s.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    localStudents.splice(index, 1);
    return NextResponse.json({ message: "Student deleted!" });
  } catch (err) {
    console.error("DELETE Error:", err);
    return NextResponse.json({ error: "Failed to delete student" }, { status: 500 });
  }
}
