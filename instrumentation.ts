export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const start = Date.now();
    console.log(`[instrumentation] Server starting at ${new Date().toISOString()}`);

    process.on("beforeExit", () => {
      const uptime = Date.now() - start;
      console.log(`[instrumentation] Server shutting down. Uptime: ${uptime}ms`);
    });
  }
}
