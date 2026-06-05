import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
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
