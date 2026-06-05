"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Home page at `/`. Renders welcome message, project description, and link to About page. */
export default function Home() {
  useEffect(() => {
    try {
      performance.mark("page-home-start");
      performance.measure("page-home-load", "layout-render-start", "page-home-start");
    } catch (err) {
      console.error("Failed to measure home page load", err);
    }
  }, []);

  return (
    <main id="main-content" style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Welcome to My Next.js App</h1>
      <p>
        This is a simple Next.js application built to demonstrate basic project
        structure, routing, and page rendering capabilities. It uses the App
        Router with TypeScript for a modern development experience.
      </p>
      <p>
        <Link href="/about">Learn more about this application</Link>
      </p>
    </main>
  );
}
