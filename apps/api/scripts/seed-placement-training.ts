/**
 * Seeds the globally-accessible "Placement Training" course.
 * Idempotent: safe to run multiple times against any environment.
 *
 * Usage:
 *   npx tsx apps/api/scripts/seed-placement-training.ts            # local .env DATABASE_URL
 *   DATABASE_URL="postgresql://..." npx tsx apps/api/scripts/seed-placement-training.ts  # Render DB
 */
import { CourseStatus, CourseType, Role, SkillLevel } from "@prisma/client";
import { prisma } from "../src/config/prisma";

const COURSE_SLUG = "placement-training";
const CATEGORY_SLUG = "placements-career";

const MODULES = [
  { title: "Resume Preparation", description: "Build a recruiter-ready resume and LinkedIn profile.", orderIndex: 0 },
  { title: "Aptitude", description: "Quantitative, logical and verbal reasoning practice.", orderIndex: 1 },
  { title: "Group Discussion", description: "Communication, leadership and GD strategies.", orderIndex: 2 },
  { title: "Interview Preparation", description: "Technical, HR and behavioral interview readiness.", orderIndex: 3 },
];

async function main() {
  const admin = await prisma.user.findFirst({
    where: { role: Role.ADMIN, status: "ACTIVE" },
    select: { id: true, email: true },
  });
  if (!admin) throw new Error("No ACTIVE admin user found — create one first");

  const category = await prisma.courseCategory.upsert({
    where: { slug: CATEGORY_SLUG },
    update: {},
    create: {
      name: "Placements & Career",
      slug: CATEGORY_SLUG,
      description: "Placement training, aptitude, interviews and career readiness.",
    },
  });

  const course = await prisma.course.upsert({
    where: { slug: COURSE_SLUG },
    update: {
      isGlobalAccess: true,
      status: CourseStatus.PUBLISHED,
      courseType: CourseType.FREE,
      price: 0,
    },
    create: {
      mentorId: admin.id,
      categoryId: category.id,
      title: "Placement Training",
      slug: COURSE_SLUG,
      subtitle: "Resume, aptitude, group discussion and interview preparation — open to every student",
      description:
        "A common placement-readiness program for all AVGOVA LMS students. Covers resume building, aptitude practice, group discussion skills and interview preparation. No separate enrollment or payment required.",
      courseType: CourseType.FREE,
      price: 0,
      status: CourseStatus.PUBLISHED,
      publishedAt: new Date(),
      skillLevel: SkillLevel.BEGINNER,
      language: "English",
      isGlobalAccess: true,
      learningObjectives: [
        "Build a professional resume and LinkedIn profile",
        "Practice aptitude and reasoning questions",
        "Develop group discussion and communication skills",
        "Prepare for technical and HR interviews",
      ],
    },
  });

  for (const mod of MODULES) {
    await prisma.courseModule.upsert({
      where: {
        courseId_orderIndex: { courseId: course.id, orderIndex: mod.orderIndex },
      },
      update: { title: mod.title, description: mod.description },
      create: { courseId: course.id, ...mod },
    });
  }

  const moduleCount = await prisma.courseModule.count({ where: { courseId: course.id } });
  const lessonCount = await prisma.lesson.count({
    where: { module: { courseId: course.id } },
  });

  console.log("Placement Training ready:");
  console.log(`  courseId: ${course.id}`);
  console.log(`  admin owner: ${admin.email}`);
  console.log(`  category: ${category.name}`);
  console.log(`  modules: ${moduleCount}, lessons: ${lessonCount}`);
  console.log(`  learn URL: /student/learn?id=${course.id}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
