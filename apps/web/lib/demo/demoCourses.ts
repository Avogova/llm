// Central demo course catalog for the frontend-only demo LMS.
// To add a YouTube video later, set `videoUrl` on any lesson below.

export interface DemoLesson {
  id: string;
  title: string;
  description: string;
  moduleTitle: string;
  videoUrl: string;
  durationMinutes: number;
  status: "AVAILABLE" | "COMING_SOON";
}

export interface DemoModule {
  id: string;
  title: string;
  summary: string;
  lessons: DemoLesson[];
}

export interface DemoCourse {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  instructorRole: string;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  durationMinutes: number;
  modules: DemoModule[];
}

interface ModuleSeed {
  title: string;
  summary: string;
}

function buildModules(courseId: string, courseTitle: string, seeds: ModuleSeed[]): DemoModule[] {
  return seeds.map((seed, mi) => {
    const lessonDefs = [
      {
        suffix: "Fundamentals",
        desc: `Core concepts, terminology and mental models for ${seed.title.toLowerCase()} in ${courseTitle}.`,
      },
      {
        suffix: "Applied Practice",
        desc: `Guided walkthroughs and worked examples covering ${seed.title.toLowerCase()} with real-world scenarios.`,
      },
      {
        suffix: "Project Lab",
        desc: `Hands-on lab building a mini project that applies everything from ${seed.title.toLowerCase()}.`,
      },
    ];
    return {
      id: `${courseId}-m${mi + 1}`,
      title: seed.title,
      summary: seed.summary,
      lessons: lessonDefs.map((l, li) => ({
        id: `${courseId}-m${mi + 1}-l${li + 1}`,
        title: `${seed.title}: ${l.suffix}`,
        description: l.desc,
        moduleTitle: seed.title,
        videoUrl: "",
        durationMinutes: 20 + ((mi * 3 + li) % 4) * 10,
        status: "COMING_SOON" as const,
      })),
    };
  });
}

function makeCourse(
  id: string,
  title: string,
  description: string,
  category: string,
  instructor: string,
  instructorRole: string,
  skillLevel: DemoCourse["skillLevel"],
  durationMinutes: number,
  seeds: ModuleSeed[],
): DemoCourse {
  return {
    id,
    slug: id,
    title,
    description,
    category,
    instructor,
    instructorRole,
    skillLevel,
    durationMinutes,
    modules: buildModules(id, title, seeds),
  };
}

const M = (title: string, summary: string): ModuleSeed => ({ title, summary });

export const DEMO_COURSES: DemoCourse[] = [
  makeCourse(
    "full-stack-development",
    "Full Stack Development",
    "Build production-grade web applications end to end — front-end frameworks, back-end APIs, databases and deployment.",
    "Web Development",
    "Arjun Mehta",
    "Senior Full Stack Engineer",
    "Intermediate",
    240,
    [
      M("Front-End Foundations", "HTML, CSS and modern JavaScript essentials for responsive interfaces."),
      M("React & State Management", "Component architecture, hooks, routing and state in React."),
      M("Back-End & Databases", "Node.js APIs, authentication, SQL/NoSQL modelling and deployment."),
    ],
  ),
  makeCourse(
    "python-development",
    "Python Development",
    "From Python syntax to real-world scripting, automation, APIs and data handling.",
    "Programming",
    "Sneha Kulkarni",
    "Python Engineer",
    "Beginner",
    210,
    [
      M("Python Essentials", "Syntax, data types, control flow and functions."),
      M("OOP & Modules", "Classes, packaging, virtual environments and best practices."),
      M("APIs & Automation", "REST calls, file handling, scheduling and mini projects."),
    ],
  ),
  makeCourse(
    "ai-ml",
    "AI & Machine Learning",
    "Understand ML workflows — data, features, model training, evaluation and deployment basics.",
    "Data & AI",
    "Dr. Kavitha Rao",
    "ML Research Lead",
    "Advanced",
    300,
    [
      M("Math & Statistics Primer", "Linear algebra, probability and the intuition behind ML."),
      M("Supervised Learning", "Regression, classification, scikit-learn and model evaluation."),
      M("Neural Networks & Deployment", "Deep learning basics, PyTorch and serving models."),
    ],
  ),
  makeCourse(
    "data-science-analytics",
    "Data Science & Analytics",
    "Turn raw data into decisions — Excel, SQL, Python analytics, visualization and storytelling.",
    "Data & AI",
    "Rohit Verma",
    "Data Analyst",
    "Beginner",
    220,
    [
      M("Data Wrangling", "Cleaning, merging and reshaping messy datasets."),
      M("SQL & BI Tools", "Queries, dashboards and visualization best practices."),
      M("Python Analytics", "Pandas, NumPy and automated reporting."),
    ],
  ),
  makeCourse(
    "aws-cloud",
    "AWS & Cloud Computing",
    "Core AWS services, IAM, EC2, S3, RDS and architecting resilient cloud workloads.",
    "Cloud",
    "Vikram Nair",
    "AWS Solutions Architect",
    "Intermediate",
    260,
    [
      M("Cloud Fundamentals", "IaaS/PaaS/SaaS, regions, AZs and the AWS shared model."),
      M("Core AWS Services", "EC2, S3, RDS, IAM and cost basics."),
      M("Architecture Patterns", "High availability, auto-scaling and Well-Architected."),
    ],
  ),
  makeCourse(
    "cloud-devops",
    "Cloud & DevOps",
    "CI/CD pipelines, containers, Kubernetes and infrastructure-as-code for fast, safe releases.",
    "Cloud",
    "Anita Desai",
    "DevOps Engineer",
    "Intermediate",
    250,
    [
      M("Linux & Scripting", "Shell essentials and automation fundamentals."),
      M("Containers & Kubernetes", "Docker, images, pods and cluster basics."),
      M("CI/CD & IaC", "Pipelines, GitOps and Terraform workflows."),
    ],
  ),
  makeCourse(
    "cyber-security",
    "Cyber Security",
    "Threat modelling, network defence, secure coding practices and incident response.",
    "Security",
    "Farhan Sheikh",
    "Security Consultant",
    "Intermediate",
    270,
    [
      M("Security Foundations", "CIA triad, threat actors and risk assessment."),
      M("Network & Web Security", "Firewalls, TLS, OWASP Top 10 and hardening."),
      M("Incident Response", "Logging, forensics basics and playbooks."),
    ],
  ),
  makeCourse(
    "ui-ux-design",
    "UI/UX Design",
    "User research, wireframing, design systems and usability testing for digital products.",
    "Design",
    "Meera Iyer",
    "Product Designer",
    "Beginner",
    190,
    [
      M("Design Thinking", "Empathy, problem framing and ideation methods."),
      M("UI Craft", "Typography, colour, layout grids and design tokens."),
      M("UX Research", "Personas, journeys, usability tests and iteration."),
    ],
  ),
  makeCourse(
    "digital-marketing",
    "Digital Marketing",
    "SEO, performance ads, content strategy and analytics to grow a brand online.",
    "Marketing",
    "Karan Malhotra",
    "Growth Marketer",
    "Beginner",
    180,
    [
      M("Marketing Fundamentals", "Funnels, positioning and audience research."),
      M("SEO & Content", "Keyword strategy, on-page SEO and content calendars."),
      M("Paid Ads & Analytics", "Google/Meta ads, budgets and KPI dashboards."),
    ],
  ),
  makeCourse(
    "business-development",
    "Business Development",
    "Market entry, partnerships, negotiation and revenue strategy for growing businesses.",
    "Business",
    "Nandini Pillai",
    "BD Manager",
    "Intermediate",
    170,
    [
      M("Market Analysis", "TAM/SAM/SOM, competitors and positioning."),
      M("Sales & Partnerships", "Pipeline building, outreach and deal structuring."),
      M("Negotiation & Growth", "BATNA, pricing and account expansion."),
    ],
  ),
  makeCourse(
    "hr-operations",
    "HR & Operations",
    "Recruitment, employee lifecycle, HR operations and process improvement.",
    "Business",
    "Suresh Kumar",
    "HR Operations Lead",
    "Beginner",
    160,
    [
      M("Talent Acquisition", "Job descriptions, sourcing and interview design."),
      M("Employee Lifecycle", "Onboarding, performance and retention."),
      M("HR Operations", "Policy, compliance and people analytics."),
    ],
  ),
  makeCourse(
    "vlsi-embedded",
    "VLSI & Embedded Systems",
    "Digital design, Verilog, embedded C and real-time systems for hardware engineers.",
    "Engineering",
    "Dr. Lakshmi Bhat",
    "VLSI Design Engineer",
    "Advanced",
    280,
    [
      M("Digital Design Basics", "Boolean logic, flip-flops and timing concepts."),
      M("Verilog & HDL", "Modules, testbenches and synthesis flow."),
      M("Embedded Systems", "Microcontrollers, RTOS and interfacing."),
    ],
  ),
];

export function getDemoCourse(idOrSlug: string): DemoCourse | undefined {
  return DEMO_COURSES.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

export function getAllDemoLessons(course: DemoCourse): DemoLesson[] {
  return course.modules.flatMap((m) => m.lessons);
}
