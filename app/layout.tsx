import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

/** Application metadata for SEO, social sharing, and browser tabs */
export const metadata: Metadata = {
  title: {
    default: "My Next.js App",
    template: "%s | My Next.js App",
  },
  description: "A basic Next.js application with pages built using the App Router.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "My Next.js App",
    description: "A basic Next.js application with pages built using the App Router.",
    type: "website",
  },
};

/** Viewport configuration for responsive rendering on mobile devices */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/**
 * Root layout wrapping every page with HTML structure, metadata, skip-to-content link,
 * a persistent navigation bar (Home / About / Contact), and responsive viewport settings.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (typeof window !== "undefined") {
    try {
      performance.mark("layout-render-start");
    } catch (err) {
      console.warn("Performance API not available", err);
    }
  }

  return (
    <html lang="en">
      <meta charSet="utf-8" />
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <header style={headerStyle}>
          <nav aria-label="Main navigation" style={navStyle}>
            <Link href="/" style={navLinkStyle}>Home</Link>
            <Link href="/about" style={navLinkStyle}>About</Link>
            <Link href="/contact" style={navLinkStyle}>Contact</Link>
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


