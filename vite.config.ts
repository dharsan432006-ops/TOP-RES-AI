import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");

  // SECURITY NOTE: GEMINI_API_KEY is inlined into the client bundle via `define`
  // below. This is client-side key exposure — acceptable only for local dev/demo.
  // Production should never embed the key here; proxy Gemini calls through a
  // backend endpoint instead.
  const apiKey = env.GEMINI_API_KEY ?? "";

  if (!apiKey && mode !== "production") {
    // eslint-disable-next-line no-console
    console.warn(
      "[vite.config] GEMINI_API_KEY is unset — GeminiService will fall back to " +
        "window.__MOCK_GEMINI mock mode. Set GEMINI_API_KEY in .env for real calls.",
    );
  }

  return {
    server: {
      port: 3000,
      host: "0.0.0.0",
    },
    plugins: [react()],
    define: {
      // Guarded so an unset key never injects `undefined` into the bundle.
      "process.env.API_KEY": JSON.stringify(apiKey),
      "process.env.GEMINI_API_KEY": JSON.stringify(apiKey),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
  };
});
