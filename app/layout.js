import "./globals.css";

export const metadata = {
  title: "Student Management",
  description: "Full CRUD with Ant Design and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ padding: "2rem", background: "#fafafa" }}>{children}</body>
    </html>
  );
}
