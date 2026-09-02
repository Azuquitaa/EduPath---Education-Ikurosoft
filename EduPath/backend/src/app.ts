import express from "express";
import cors from "cors";
import { env } from "./config/env";

import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import courseRoutes from "./modules/courses/course.routes";
import activityRoutes from "./modules/activities/activity.routes";
import progressRoutes from "./modules/progress/progress.routes";
import gamificationRoutes from "./modules/gamification/gamification.routes";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "EduPath API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/gamification", gamificationRoutes);

export default app;