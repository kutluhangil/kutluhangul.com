import type { Express } from "express";
import type { Server } from "http";
import projects from "../api/projects";
import repo from "../api/repo";
import presence from "../api/presence";
import contributions from "../api/contributions";

/** The Vercel functions in `api/`, served the same way by the local server. */
export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.get("/api/projects", projects);
  app.get("/api/repo", repo);
  app.get("/api/contributions", contributions);
  // the visitor counter needs the Upstash keys; without them the footer simply hides it
  if (process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL) app.get("/api/presence", presence);
  return httpServer;
}
