// localStorage-backed demo progress persistence.

const keyFor = (courseId: string) => `avgova-demo-progress-${courseId}`;

export interface DemoProgress {
  completedLessonIds: string[];
  updatedAt: string;
}

export function getDemoProgress(courseId: string): DemoProgress {
  if (typeof window === "undefined") {
    return { completedLessonIds: [], updatedAt: "" };
  }
  try {
    const raw = window.localStorage.getItem(keyFor(courseId));
    if (raw) {
      const parsed = JSON.parse(raw) as DemoProgress;
      return { completedLessonIds: parsed.completedLessonIds || [], updatedAt: parsed.updatedAt || "" };
    }
  } catch {
    // fall through
  }
  return { completedLessonIds: [], updatedAt: "" };
}

export function isLessonComplete(courseId: string, lessonId: string): boolean {
  return getDemoProgress(courseId).completedLessonIds.includes(lessonId);
}

export function setLessonComplete(courseId: string, lessonId: string, complete: boolean): DemoProgress {
  const current = getDemoProgress(courseId);
  const set = new Set(current.completedLessonIds);
  if (complete) set.add(lessonId);
  else set.delete(lessonId);
  const next: DemoProgress = {
    completedLessonIds: Array.from(set),
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(keyFor(courseId), JSON.stringify(next));
  }
  return next;
}

export function getCourseProgressPercent(courseId: string, totalLessons: number): number {
  if (totalLessons <= 0) return 0;
  return Math.round((getDemoProgress(courseId).completedLessonIds.length / totalLessons) * 100);
}
