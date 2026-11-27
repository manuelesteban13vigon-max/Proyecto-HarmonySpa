import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// El proxy reenvía /api al backend FastAPI, así el navegador no
// bloquea las peticiones por CORS durante el desarrollo.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const target = env.VITE_PROXY_TARGET || "http://127.0.0.1:8000";

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        "/api": { target, changeOrigin: true },
      },
    },
  };
});
