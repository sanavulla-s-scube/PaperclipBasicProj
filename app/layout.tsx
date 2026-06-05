import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Next.js App",
  description: "A basic Next.js application with two pages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header style={headerStyle}>
          <nav style={navStyle}>
            <Link href="/" style={navLinkStyle}>Home</Link>
            <Link href="/about" style={navLinkStyle}>About</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}

const headerStyle: React.CSSProperties = {
  borderBottom: "1px solid #e5e7eb",
  padding: "0.75rem 0",
  marginBottom: "1.5rem",
};

const navStyle: React.CSSProperties = {
  display: "flex",
  gap: "1.5rem",
};

const navLinkStyle: React.CSSProperties = {
  color: "#2563eb",
  textDecoration: "none",
  fontWeight: 500,
  fontSize: "1rem",
};
