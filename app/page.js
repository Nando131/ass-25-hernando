"use client";
import { Button } from "antd";
import Link from "next/link";

export default function HomePage() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h1 style={{ fontSize: "28px", fontWeight: "600" }}>
        Welcome to Student Management
      </h1>
      <p style={{ marginBottom: "20px", fontSize: "16px", color: "#555" }}>
        Click below to manage your students.
      </p>
      <Link href="/students">
        <Button type="primary" size="large">
          Go to Students
        </Button>
      </Link>
    </div>
  );
}
