/**
 * Seeds verified YouTube lessons into the Placement Training course.
 * Idempotent: skips videos already present (matched by videoUrl).
 *
 * Usage:
 *   npx tsx apps/api/scripts/seed-placement-lessons.ts
 *   DATABASE_URL="postgresql://..." npx tsx apps/api/scripts/seed-placement-lessons.ts
 */
import { prisma } from "../src/config/prisma";

const COURSE_SLUG = "placement-training";

// Verified via YouTube oEmbed / playability check on 2026-12-27.
// DO NOT add unverified URLs — broken links must never be published.
const LESSONS: {
  moduleTitle: string;
  title: string;
  description: string;
  videoUrl: string;
  durationSeconds: number;
}[] = [
  // ---- Resume Preparation ----
  {
    moduleTitle: "Resume Preparation",
    title: "5 Resume Formats ATS Always Rejects — Free Template for Freshers (2026)",
    description:
      "Learn which resume formats Applicant Tracking Systems reject and get a free freshers template that parses correctly.",
    videoUrl: "https://www.youtube.com/watch?v=18qMKn_RtMw",
    durationSeconds: 0,
  },
  {
    moduleTitle: "Resume Preparation",
    title: "Best Resume Format for Freshers in 2026 | Perfect Resume Tips",
    description:
      "Step-by-step resume formatting tips for freshers — structure, keywords and common mistakes to avoid.",
    videoUrl: "https://www.youtube.com/watch?v=H8BIFwfcBxs",
    durationSeconds: 0,
  },
  // ---- Aptitude ----
  {
    moduleTitle: "Aptitude",
    title: "Aptitude & Reasoning Playlist",
    description:
      "A curated playlist covering quantitative aptitude, reasoning and problem-solving topics for placements.",
    videoUrl: "https://youtube.com/playlist?list=PLMufDeLh5x2CuBcH_y1hmvmwIBgtFxVdv",
    durationSeconds: 0,
  },
  {
    moduleTitle: "Aptitude",
    title: "Extended Lockdown Training Day 30 - Probability",
    description: "Probability concepts and practice questions for placement aptitude tests.",
    videoUrl: "https://youtu.be/Ve2rH66dwV4",
    durationSeconds: 0,
  },
  {
    moduleTitle: "Aptitude",
    title: "Extended Lockdown Training Day 10 - Directions & Blood Relations",
    description: "Directions sense and blood-relation reasoning — frequent GD/interview aptitude topics.",
    videoUrl: "https://youtu.be/QE3H7WCaOpY",
    durationSeconds: 0,
  },
  // ---- Group Discussion ----
  {
    moduleTitle: "Group Discussion",
    title: "How to Crack Group Discussion (Hindi)",
    description:
      "Practical GD strategies — how to enter, contribute, handle interruptions and leave a strong impression.",
    videoUrl: "https://www.youtube.com/watch?v=04QYCsaOdLM",
    durationSeconds: 0,
  },
  // ---- Interview Preparation ----
  {
    moduleTitle: "Interview Preparation",
    title: "Interview Question: Tell Me Something About Yourself?",
    description:
      "How to answer the most common interview opener with a structured, confident response.",
    videoUrl: "https://www.youtube.com/watch?v=r_w9gRRbC6s",
    durationSeconds: 0,
  },
  {
    moduleTitle: "Interview Preparation",
    title: "08 Common Interview Questions and Answers",
    description:
      "Eight frequently asked interview questions with model answers to prepare for HR rounds.",
    videoUrl: "https://www.youtube.com/watch?v=1mHjMNZZvFo",
    durationSeconds: 0,
  },
];

async function main() {
  const course = await prisma.course.findUnique({
    where: { slug: COURSE_SLUG },
    include: { modules: { include: { lessons: true } } },
  });
  if (!course) throw new Error(`Course '${COURSE_SLUG}' not found — run seed-placement-training.ts first`);
  if (!course.isGlobalAccess) {
    console.warn("WARNING: course.isGlobalAccess is false — students will NOT get free access");
  }

  let created = 0;
  let skipped = 0;
  const nextOrder = new Map<string, number>();
  for (const mod of course.modules) {
    nextOrder.set(
      mod.id,
      mod.lessons.reduce((mx, l) => Math.max(mx, l.orderIndex), -1) + 1,
    );
  }

  const existingUrls = new Set(
    course.modules.flatMap((m) => m.lessons.map((l) => l.videoUrl).filter(Boolean)),
  );

  for (const item of LESSONS) {
    const mod = course.modules.find((m) => m.title === item.moduleTitle);
    if (!mod) {
      console.warn(`  ! module not found: ${item.moduleTitle} — skipping '${item.title}'`);
      continue;
    }
    if (existingUrls.has(item.videoUrl)) {
      skipped++;
      continue;
    }
    const orderIndex = nextOrder.get(mod.id)!;
    nextOrder.set(mod.id, orderIndex + 1);
    existingUrls.add(item.videoUrl);
    await prisma.lesson.create({
      data: {
        moduleId: mod.id,
        title: item.title,
        description: item.description,
        videoUrl: item.videoUrl,
        orderIndex,
        isPreview: true,
      },
    });
    created++;
    console.log(`  + [${item.moduleTitle}] ${item.title}`);
  }

  const total = await prisma.lesson.count({ where: { module: { courseId: course.id } } });
  console.log(`Done. created=${created} skipped=${skipped} totalLessons=${total}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
