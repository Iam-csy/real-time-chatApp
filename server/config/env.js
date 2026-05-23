import dotenv from "dotenv";

dotenv.config();

const isProd = process.env.NODE_ENV === "production";

function getRequired(name, devDefault) {
  const value = process.env[name]?.trim();
  if (value) return value;
  if (isProd) {
    throw new Error(
      `Missing required environment variable: ${name}. See server/.env.example`
    );
  }
  if (devDefault === undefined) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return devDefault;
}

function parseClientUrls() {
  const raw = getRequired("CLIENT_URL", "http://localhost:5173");
  return raw
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean);
}

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProd,
  port: Number(process.env.PORT) || 5000,
  mongoUri: getRequired("MONGO_URI", "mongodb://127.0.0.1:27017/socket_chat_app"),
  jwtSecret: getRequired("JWT_SECRET", "dev-only-change-before-production"),
  clientUrls: parseClientUrls(),
  serveClient: process.env.SERVE_CLIENT === "true",
  cookieSecure: process.env.COOKIE_SECURE === "true" || isProd,
  cookieSameSite:
    process.env.COOKIE_SAME_SITE ||
    (isProd ? "strict" : "lax"),
};

export const getCorsOrigin = () => {
  if (env.clientUrls.length === 1) return env.clientUrls[0];
  return env.clientUrls;
};
