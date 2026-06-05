"use client";

import Link from "next/link";
import { useEffect } from "react";
import styles from "./about.module.css";

/** About page at `/about`. Displays app description and back link to Home. Styles are scoped via CSS Module. */
export default function About() {
  useEffect(() => {
    try {
      performance.mark("page-about-start");
      performance.measure("page-about-load", "layout-render-start", "page-about-start");
    } catch (err) {
      console.error("Failed to measure about page load", err);
    }
  }, []);

  return (
    <main id="main-content" className={styles.container}>
      <h1 className={styles.heading}>About This Application</h1>
      <p className={styles.text}>
        This is a basic Next.js application built to demonstrate routing,
        layout, and component-scoped styling. It uses the App Router with
        TypeScript and CSS Modules for a clean, modern structure.
      </p>
      <p className={styles.text}>
        The project serves as a scaffold for learning how pages, layouts, and
        navigation work together in Next.js 15.
      </p>
      <Link href="/" className={styles.backLink}>
        &larr; Back to Home
      </Link>
    </main>
  );
}
