import Link from "next/link";
import styles from "./about.module.css";

export default function About() {
  return (
    <main className={styles.container}>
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
