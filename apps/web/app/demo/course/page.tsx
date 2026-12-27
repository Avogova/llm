"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Circle,
  Clock,
  LogOut,
  PlayCircle,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoVideoPlayer } from "@/components/demo/video-player";
import {
  getDemoCourse,
  getAllDemoLessons,
  PLACEMENT_TRAINING_COURSE_ID,
  type DemoLesson,
} from "@/lib/demo/demoCourses";
import { canAccessDemoCourse, getDemoSession, logoutDemo } from "@/lib/demo/demoAuth";
import {
  getCourseProgressPercent,
  getDemoProgress,
  setLessonComplete,
} from "@/lib/demo/demoStorage";
import { formatDuration } from "@/lib/utils";

function CourseDashboardInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseId = searchParams.get("course") || "";

  const course = useMemo(() => getDemoCourse(courseId), [courseId]);
  const session = useMemo(() => getDemoSession(), []);
  const allLessons = useMemo(() => (course ? getAllDemoLessons(course) : []), [course]);

  const [selectedLessonId, setSelectedLessonId] = useState<string>("");
  const [progress, setProgress] = useState<{ completed: string[]; percent: number }>({
    completed: [],
    percent: 0,
  });

  // Auth guard — students can only open the course their credentials unlock.
  useEffect(() => {
    if (!course || !canAccessDemoCourse(course.id)) {
      router.replace("/login");
    }
  }, [course, router]);

  useEffect(() => {
    if (!course) return;
    const p = getDemoProgress(course.id);
    setProgress({
      completed: p.completedLessonIds,
      percent: getCourseProgressPercent(course.id, allLessons.length),
    });
    if (!selectedLessonId && allLessons.length > 0) {
      const firstIncomplete = allLessons.find((l) => !p.completedLessonIds.includes(l.id));
      setSelectedLessonId((firstIncomplete || allLessons[0]).id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?.id]);

  const isSharedCourse = course?.id === PLACEMENT_TRAINING_COURSE_ID;
  if (!course || !session || (session.courseId !== course.id && !isSharedCourse)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Verifying access...
      </div>
    );
  }

  const selectedLesson: DemoLesson | undefined =
    allLessons.find((l) => l.id === selectedLessonId) || allLessons[0];
  const completedSet = new Set(progress.completed);

  function handleToggleComplete(lesson: DemoLesson) {
    const next = setLessonComplete(course.id, lesson.id, !completedSet.has(lesson.id));
    setProgress({
      completed: next.completedLessonIds,
      percent: getCourseProgressPercent(course.id, allLessons.length),
    });
    toast.success(
      completedSet.has(lesson.id) ? "Lesson marked incomplete" : "Lesson marked complete",
    );
  }

  function handleLogout() {
    logoutDemo();
    toast.success("Signed out");
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo href="/" />
            <Badge variant="cyan">DEMO COURSE</Badge>
          </div>
          <div className="flex items-center gap-3">
            {!isSharedCourse ? (
              <Link href={`/demo/course?course=${PLACEMENT_TRAINING_COURSE_ID}`}>
                <Button variant="outline" size="sm">
                  <Briefcase className="h-4 w-4" /> Placement Training
                </Button>
              </Link>
            ) : (
              <Link href={`/demo/course?course=${session.courseId}`}>
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4" /> Back to My Course
                </Button>
              </Link>
            )}
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{session.username}</p>
              <p className="text-[11px] text-muted-foreground">{course.title}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Course overview */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
            {course.category}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-foreground">{course.title}</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{course.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" /> {course.instructor} · {course.instructorRole}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {formatDuration(course.durationMinutes)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" /> {course.modules.length} modules ·{" "}
              {allLessons.length} lessons
            </span>
            <Badge variant="outline">{course.skillLevel}</Badge>
          </div>

          {/* Progress */}
          <div className="mt-5 max-w-xl">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold">Course Progress</span>
              <span className="text-muted-foreground">
                {progress.completed.length}/{allLessons.length} lessons · {progress.percent}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan transition-all duration-500"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Syllabus */}
          <Card className="h-fit">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Course Syllabus</CardTitle>
            </CardHeader>
            <CardContent className="max-h-[70vh] space-y-4 overflow-y-auto">
              {course.modules.map((mod, mi) => (
                <div key={mod.id}>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Module {mi + 1}: {mod.title}
                  </p>
                  <div className="space-y-1">
                    {mod.lessons.map((lesson) => {
                      const done = completedSet.has(lesson.id);
                      const active = selectedLesson?.id === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => setSelectedLessonId(lesson.id)}
                          className={`flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                            active
                              ? "bg-brand-blue/10 font-semibold text-brand-blue"
                              : "hover:bg-muted/60"
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />
                          ) : (
                            <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          )}
                          <span className="min-w-0">
                            <span className="line-clamp-2">{lesson.title}</span>
                            <span className="text-[10px] font-normal text-muted-foreground">
                              {formatDuration(lesson.durationMinutes)}
                              {lesson.status === "COMING_SOON" ? " · Video soon" : ""}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Lesson view */}
          <div className="space-y-4">
            {selectedLesson ? (
              <>
                <DemoVideoPlayer videoUrl={selectedLesson.videoUrl} title={selectedLesson.title} />
                <Card>
                  <CardContent className="space-y-3 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                          {selectedLesson.moduleTitle}
                        </p>
                        <h2 className="mt-1 text-lg font-bold">{selectedLesson.title}</h2>
                      </div>
                      <div className="flex items-center gap-2">
                        {completedSet.has(selectedLesson.id) ? (
                          <Badge variant="success">Completed</Badge>
                        ) : (
                          <Badge variant="warning">In Progress</Badge>
                        )}
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {formatDuration(selectedLesson.durationMinutes)}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedLesson.description}</p>
                    <div className="flex items-center gap-3 pt-1">
                      <Button
                        size="sm"
                        variant={completedSet.has(selectedLesson.id) ? "outline" : "default"}
                        onClick={() => handleToggleComplete(selectedLesson)}
                      >
                        {completedSet.has(selectedLesson.id) ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" /> Marked Complete
                          </>
                        ) : (
                          <>
                            <PlayCircle className="h-4 w-4" /> Mark as Complete
                          </>
                        )}
                      </Button>
                      <Link href="/courses" className="text-xs text-brand-blue hover:underline">
                        Browse all courses
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="p-10 text-center text-sm text-muted-foreground">
                  Select a lesson from the syllabus to begin.
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function DemoCoursePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
          Loading course...
        </div>
      }
    >
      <CourseDashboardInner />
    </Suspense>
  );
}
