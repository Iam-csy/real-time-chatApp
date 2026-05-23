import { cwd } from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), "");

  const devServerUrl = env.VITE_DEV_SERVER_URL || "http://localhost:5000";

  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api": {
          target: devServerUrl,
          changeOrigin: true,
        },
        "/socket.io": {
          target: devServerUrl,
          ws: true,
        },
      },
    },
  };
});
