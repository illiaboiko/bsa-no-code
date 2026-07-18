import "dotenv/config";

export const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  adminEmail: process.env.ADMIN_EMAIL || "admin@mail.com",
  adminPassword: process.env.ADMIN_PASSWORD || "Pa55word",
  sessionSecret: process.env.SESSION_SECRET || "change-me-in-production",
};
