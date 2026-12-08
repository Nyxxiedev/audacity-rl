import "dotenv/config";
import express, { type NextFunction, type Request, type Response } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { RANKS, ROLES, site } from "./data/site";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const APPLICATIONS_FILE = path.join(DATA_DIR, "applications.ndjson");

const discordInvite = process.env.DISCORD_INVITE?.trim() || "https://discord.gg/YOUR-INVITE";
const discordIsPlaceholder = discordInvite.includes("YOUR-INVITE");

app.disable("x-powered-by");
app.set("view engine", "ejs");
app.set("views", path.join(ROOT, "views"));

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(ROOT, "public")));
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

/* ------------------------------------------------------------------ */
/* page                                                                */
/* ------------------------------------------------------------------ */

app.get("/", (_req, res) => {
  res.render("index", {
    site,
    ranks: RANKS,
    roles: ROLES,
    discordInvite,
    discordIsPlaceholder,
    year: new Date().getFullYear(),
  });
});

/* ------------------------------------------------------------------ */
/* applications                                                        */
/* ------------------------------------------------------------------ */

type ApplicationInput = {
  handle: string;
  discord: string;
  rank: string;
  role: string;
  message: string;
};

type ValidationResult =
  | { ok: true; data: ApplicationInput }
  | { ok: false; errors: string[] };

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validateApplication(body: unknown): ValidationResult {
  const payload = (body ?? {}) as Record<string, unknown>;
  const handle = asString(payload.handle);
  const discord = asString(payload.discord);
  const rank = asString(payload.rank);
  const role = asString(payload.role);
  const message = asString(payload.message);
  const errors: string[] = [];

  if (handle.length < 2 || handle.length > 40) {
    errors.push("Handle must be between 2 and 40 characters.");
  }
  if (discord.length < 2 || discord.length > 60) {
    errors.push("Discord username must be between 2 and 60 characters.");
  }
  if (!(RANKS as readonly string[]).includes(rank)) {
    errors.push("Pick a valid peak rank.");
  }
  if (!(ROLES as readonly string[]).includes(role)) {
    errors.push("Pick a valid role.");
  }
  if (message.length < 10 || message.length > 1200) {
    errors.push("Tell us a little more — 10 to 1200 characters.");
  }

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, data: { handle, discord, rank, role, message } };
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const attempts = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    attempts.set(key, recent);
    return true;
  }
  recent.push(now);
  attempts.set(key, recent);
  return false;
}

app.post("/api/apply", async (req: Request, res: Response) => {
  const key = req.ip ?? "unknown";
  if (isRateLimited(key)) {
    res.status(429).json({
      ok: false,
      message: "Too many applications from this connection. Try again later.",
    });
    return;
  }

  const result = validateApplication(req.body);
  if (!result.ok) {
    res.status(400).json({ ok: false, message: result.errors[0], errors: result.errors });
    return;
  }

  const record = {
    id: randomUUID(),
    ...result.data,
    submittedAt: new Date().toISOString(),
  };

  try {
    await fs.appendFile(APPLICATIONS_FILE, `${JSON.stringify(record)}\n`, "utf8");
  } catch (error) {
    console.error("Failed to save application:", error);
    res.status(500).json({ ok: false, message: "Could not save your application. Try again." });
    return;
  }

  res.status(201).json({ ok: true, message: "Application received. We'll be in touch on Discord." });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.use("/api", (_req, res) => {
  res.status(404).json({ ok: false, message: "Not found." });
});

/* ------------------------------------------------------------------ */
/* errors                                                              */
/* ------------------------------------------------------------------ */

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof SyntaxError) {
    res.status(400).json({ ok: false, message: "Malformed request body." });
    return;
  }
  console.error(err);
  res.status(500).json({ ok: false, message: "Server error." });
});

/* ------------------------------------------------------------------ */
/* boot                                                                */
/* ------------------------------------------------------------------ */

async function start(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  app.listen(PORT, () => {
    console.log(`Audacity running at http://localhost:${PORT}`);
  });
}

start().catch((error: unknown) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
