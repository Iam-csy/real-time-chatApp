import express from "express";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import { env, getCorsOrigin } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import { initializeSocket } from "./socket.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

connectDB();

const app = express();
const server = http.createServer(app);

initializeSocket(server);

app.use(
  cors({
    origin: getCorsOrigin(),
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api", authRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", env: env.nodeEnv });
});

if (env.serveClient) {
  const clientDist = path.resolve(__dirname, "../client/dist");
  app.use(express.static(clientDist));

  app.get(/^(?!\/api|\/socket\.io).*/, (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

server.listen(env.port, () => {
  console.log(`Server running on port ${env.port} (${env.nodeEnv})`);
  if (env.serveClient) {
    console.log("Serving client static files from client/dist");
  }
});
