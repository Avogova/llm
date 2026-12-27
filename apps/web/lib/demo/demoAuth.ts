// Frontend-only demo authentication. Credentials are public demo values —
// this is NOT real authentication and stores no sensitive data.

import { getDemoCourse, PLACEMENT_TRAINING_COURSE_ID } from "./demoCourses";
import { findDemoCredential } from "./demoCredentials";

const SESSION_KEY = "avgova-demo-session";

export interface DemoSession {
  courseId: string;
  courseName: string;
  username: string;
  loginAt: string;
}

export interface DemoLoginResult {
  ok: boolean;
  session?: DemoSession;
  error?: string;
}

export function loginDemo(username: string, password: string): DemoLoginResult {
  const cred = findDemoCredential(username);
  if (!cred) {
    return { ok: false, error: "Invalid username or password." };
  }
  if (cred.password !== password) {
    return { ok: false, error: "Invalid username or password." };
  }
  const course = getDemoCourse(cred.courseId);
  const session: DemoSession = {
    courseId: cred.courseId,
    courseName: course?.title || cred.courseName,
    username: cred.username,
    loginAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
  return { ok: true, session };
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function logoutDemo(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export function canAccessDemoCourse(courseId: string): boolean {
  const session = getDemoSession();
  if (!session) return false;
  // Placement Training is a shared module — every demo student can open it.
  if (courseId === PLACEMENT_TRAINING_COURSE_ID) return true;
  return session.courseId === courseId;
}
