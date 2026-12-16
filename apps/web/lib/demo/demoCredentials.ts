// Public demo credentials — NOT real authentication. Safe to display.

export interface DemoCredential {
  courseId: string;
  courseName: string;
  username: string;
  password: string;
}

export const DEMO_CREDENTIALS: DemoCredential[] = [
  { courseId: "full-stack-development", courseName: "Full Stack Development", username: "student.fsd", password: "FSD@Learn26" },
  { courseId: "python-development", courseName: "Python Development", username: "student.python", password: "Py@Learn26" },
  { courseId: "ai-ml", courseName: "AI & Machine Learning", username: "student.aiml", password: "AI@Learn26" },
  { courseId: "data-science-analytics", courseName: "Data Science & Analytics", username: "student.ds", password: "DS@Learn26" },
  { courseId: "aws-cloud", courseName: "AWS & Cloud Computing", username: "student.aws", password: "AWS@Learn26" },
  { courseId: "cloud-devops", courseName: "Cloud & DevOps", username: "student.devops", password: "DO@Learn26" },
  { courseId: "cyber-security", courseName: "Cyber Security", username: "student.sec", password: "SEC@Learn26" },
  { courseId: "ui-ux-design", courseName: "UI/UX Design", username: "student.uiux", password: "UX@Learn26" },
  { courseId: "digital-marketing", courseName: "Digital Marketing", username: "student.dmt", password: "DMT@Learn26" },
  { courseId: "business-development", courseName: "Business Development", username: "student.bd", password: "BD@Learn26" },
  { courseId: "hr-operations", courseName: "HR & Operations", username: "student.hr", password: "HR@Learn26" },
  { courseId: "vlsi-embedded", courseName: "VLSI & Embedded Systems", username: "student.vlsi", password: "VLSI@Learn26" },
];

export function findDemoCredential(username: string) {
  const u = username.trim().toLowerCase();
  return DEMO_CREDENTIALS.find((c) => c.username.toLowerCase() === u);
}
