import path from "path";
import express, { type Express } from "express";
import session from "express-session";
import { env } from "./config/env";
import apiRouter from "./routes";
import { errorHandler } from "./middleware/errorHandler";

const WEB_DIST = path.join(__dirname, "../../web/dist");

export function createApp(): Express {
  const app = express();

  // Render (and most PaaS hosts) terminate TLS at a proxy and forward requests
  // to this process over plain HTTP. Without this, req.secure is always false,
  // and express-session silently refuses to set a `Secure` cookie on login.
  app.set("trust proxy", 1);

  app.use(express.json());
  app.use(
    session({
      name: "stayfinder.sid",
      secret: env.sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: env.nodeEnv === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 8,
      },
    })
  );

  app.use("/api", apiRouter);
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use(express.static(WEB_DIST));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(WEB_DIST, "index.html"));
  });

  app.use(errorHandler);

  return app;
}
