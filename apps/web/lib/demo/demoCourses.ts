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

function lesson(
  id: string,
  title: string,
  description: string,
  moduleTitle: string,
  durationMinutes: number,
  videoUrl = "",
): DemoLesson {
  return {
    id,
    title,
    description,
    moduleTitle,
    videoUrl,
    durationMinutes,
    status: videoUrl ? "AVAILABLE" : "COMING_SOON",
  };
}

export const DEMO_COURSES: DemoCourse[] = [
  {
    id: "full-stack-development",
    slug: "full-stack-development",
    title: "Full Stack Development",
    description:
      "Build production-grade web applications end to end — HTML/CSS, JavaScript, TypeScript, React, Next.js, Node.js, databases and deployment.",
    category: "Web Development",
    instructor: "HuXn WebDev",
    instructorRole: "Full Stack Developer & Educator",
    skillLevel: "Intermediate",
    durationMinutes: 10760,
    modules: [
      {
        id: "fsd-m1",
        title: "Web Foundations",
        summary: "HTML, CSS, JavaScript, TypeScript and computer science basics.",
        lessons: [
          lesson("fsd-m1-l1", "HTML & CSS Masterclass", "Master HTML & CSS by building 15 professional projects — layouts, flexbox, grid, animations and responsive design.", "Web Foundations", 840),
          lesson("fsd-m1-l2", "Master Tailwind CSS", "Master Tailwind CSS and build 3 real-world projects with utility-first styling.", "Web Foundations", 180),
          lesson("fsd-m1-l3", "JavaScript & DOM", "From zero to full-stack JavaScript — variables, functions, DOM manipulation, ES6+ and projects.", "Web Foundations", 600),
          lesson("fsd-m1-l4", "Data Structures & Algorithms", "Core DSA concepts in JavaScript — arrays, linked lists, trees, graphs and problem solving.", "Web Foundations", 900),
          lesson("fsd-m1-l5", "TypeScript Complete Course", "A deep dive from beginner to advanced — types, generics, interfaces and real projects.", "Web Foundations", 240),
        ],
      },
      {
        id: "fsd-m2",
        title: "Back-End & Databases",
        summary: "Databases, Node.js, Express, MongoDB and real-time sockets.",
        lessons: [
          lesson("fsd-m2-l1", "MySQL Mastery", "From beginner to mastery — schema design, queries, joins, indexes and administration.", "Back-End & Databases", 240),
          lesson("fsd-m2-l2", "Complete Node.js Bootcamp", "Unlock server-side JavaScript — modules, file system, npm, async programming and Express-ready skills.", "Back-End & Databases", 10740),
          lesson("fsd-m2-l3", "Express.js Mastery", "Build fast, scalable REST APIs with Express.js — routing, middleware, auth and error handling.", "Back-End & Databases", 300),
          lesson("fsd-m2-l4", "MongoDB & Mongoose", "NoSQL database mastery — collections, aggregation, Mongoose ODM and scalable app design.", "Back-End & Databases", 420),
          lesson("fsd-m2-l5", "Socket.IO Mastery", "Real-time web development — websockets, rooms, namespaces and live apps.", "Back-End & Databases", 300),
          lesson("fsd-m2-l6", "MERN Stack Mastery", "Build a scalable full-stack app — MongoDB, Express, React, Node in one project.", "Back-End & Databases", 600),
        ],
      },
      {
        id: "fsd-m3",
        title: "Frontend Frameworks",
        summary: "React, Next.js, GraphQL, Vue and Svelte.",
        lessons: [
          lesson("fsd-m3-l1", "React 19 Monster Class", "50+ hours of React — hooks, TypeScript, state management, testing, design systems and projects.", "Frontend Frameworks", 7136),
          lesson("fsd-m3-l2", "Next.js — Part 1", "The biggest Next.js course on the internet — App Router, SSR, data fetching and deployment.", "Frontend Frameworks", 780),
          lesson("fsd-m3-l3", "Next.js 15 — Part 2", "Advanced Next.js 15 — server components, actions, caching and production patterns.", "Frontend Frameworks", 900),
          lesson("fsd-m3-l4", "Next.js Animations Masterclass", "The real power of Motion.dev — scroll animations, transitions and micro-interactions.", "Frontend Frameworks", 240),
          lesson("fsd-m3-l5", "GraphQL Super Simplified", "GraphQL from scratch — queries, mutations, Apollo and when to use it.", "Frontend Frameworks", 180),
          lesson("fsd-m3-l6", "Vue.js Complete Course", "Vue 3 essentials and 10 projects — composition API, Pinia and ecosystem.", "Frontend Frameworks", 480),
          lesson("fsd-m3-l7", "Svelte 5 Complete Course", "Modern Svelte 5 — runes, stores and building fast reactive UIs.", "Frontend Frameworks", 360),
        ],
      },
      {
        id: "fsd-m4",
        title: "Mobile & Tooling",
        summary: "React Native, editor mastery and extra projects.",
        lessons: [
          lesson("fsd-m4-l1", "React Native 2024", "Pixel Native — build mobile apps with Expo, Expo Router, TypeScript and Zustand.", "Mobile & Tooling", 480),
          lesson("fsd-m4-l2", "VS Code Mastery", "Beginner to advanced tips and hacks for professional web development.", "Mobile & Tooling", 180),
          lesson("fsd-m4-l3", "YouTube Data API Projects", "Master the YouTube API by building 10 real-world projects.", "Mobile & Tooling", 420),
          lesson("fsd-m4-l4", "Mega Playlist — All Lessons", "The complete web development mega playlist — every course in one continuous player.", "Mobile & Tooling", 10760),
        ],
      },
    ],
  },
  {
    id: "python-development",
    slug: "python-development",
    title: "Python Development",
    description:
      "Harvard CS50P — learn Python from first principles: syntax, functions, loops, OOP and real problem-solving.",
    category: "Programming",
    instructor: "Dr. David J. Malan",
    instructorRole: "Harvard University · CS50P",
    skillLevel: "Beginner",
    durationMinutes: 660,
    modules: [
      {
        id: "py-m1",
        title: "Python Fundamentals",
        summary: "CS50P weeks 0–2: variables, conditionals and loops.",
        lessons: [
          lesson("py-m1-l1", "Introduction to Python", "CS50P lecture 0 — what Python is, why it matters, and how to get started.", "Python Fundamentals", 90, "https://youtu.be/OvKCESUCWII"),
          lesson("py-m1-l2", "Functions and Variables", "CS50P lecture 1 — variables, types, operators and writing your first functions.", "Python Fundamentals", 60, "https://youtu.be/JP7ITIXGpHk"),
          lesson("py-m1-l3", "Conditionals", "CS50P lecture 2 — if/elif/else, boolean logic and decision making.", "Python Fundamentals", 60, "https://youtu.be/_b6NgY_pMdw"),
          lesson("py-m1-l4", "Loops", "CS50P lecture 3 — while loops, for loops, iterators and controlling repetition.", "Python Fundamentals", 60, "https://youtu.be/-7xg8pGcP6w"),
        ],
      },
      {
        id: "py-m2",
        title: "Core Python",
        summary: "CS50P weeks 3–6: exceptions, libraries, testing, files and regex.",
        lessons: [
          lesson("py-m2-l1", "Exceptions", "CS50P lecture 4 — try/except, raising errors and defensive programming.", "Core Python", 60, "https://youtu.be/LW7g1169v7w"),
          lesson("py-m2-l2", "Libraries", "CS50P lecture 5 — importing modules, packages and the Python ecosystem.", "Core Python", 60, "https://youtu.be/MztLZWibctI"),
          lesson("py-m2-l3", "Unit Testing", "CS50P lecture 6 — pytest, assertions and writing reliable code.", "Core Python", 60, "https://youtu.be/tIrcxwLqzjQ"),
          lesson("py-m2-l4", "File Handling (File I/O)", "CS50P lecture 7 — reading, writing and working with files.", "Core Python", 60, "https://youtu.be/KD-Yoel6EVQ"),
          lesson("py-m2-l5", "Regular Expressions", "CS50P lecture 8 — pattern matching with regex for real-world text.", "Core Python", 60, "https://youtu.be/hy3sd9MOAcc"),
        ],
      },
      {
        id: "py-m3",
        title: "OOP & Beyond",
        summary: "CS50P weeks 7–8: object-oriented programming and final concepts.",
        lessons: [
          lesson("py-m3-l1", "Object-Oriented Programming (OOP)", "CS50P lecture 9 — classes, objects, methods, inheritance and encapsulation.", "OOP & Beyond", 90, "https://youtu.be/e4fwY9ZsxPw"),
          lesson("py-m3-l2", "Advanced Python Concepts (Et Cetera)", "CS50P lecture 10 — type hints, decorators, comprehensions and et cetera.", "OOP & Beyond", 60, "https://youtu.be/6pgodt1mezg"),
        ],
      },
    ],
  },
  {
    id: "ai-ml",
    slug: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Machine Learning with Python (Codebasics) — regression, classification, clustering, model tuning, deployment and capstone projects.",
    category: "Data & AI",
    instructor: "Codebasics",
    instructorRole: "Machine Learning with Python",
    skillLevel: "Intermediate",
    durationMinutes: 3000,
    modules: [
      {
        id: "ai-m1",
        title: "ML Foundations",
        summary: "Introduction, regression, gradient descent and logistic classification.",
        lessons: [
          lesson("ai-m1-l1", "Introduction to Machine Learning", "What ML is, types of learning and the end-to-end workflow.", "ML Foundations", 45, "https://youtu.be/gmvvaobm7eQ"),
          lesson("ai-m1-l2", "Linear Regression – Single Variable", "Simple linear regression with scikit-learn and visualization.", "ML Foundations", 45, "https://youtu.be/8jazNUpO3lQ"),
          lesson("ai-m1-l3", "Linear Regression – Multiple Variables", "Multivariate regression, feature importance and evaluation.", "ML Foundations", 60, "https://youtu.be/J_LnPL3Qg70"),
          lesson("ai-m1-l4", "Gradient Descent and Cost Function", "The math and intuition behind model optimization.", "ML Foundations", 45, "https://youtu.be/vsWrXfO3wWw"),
          lesson("ai-m1-l5", "Saving Models Using Joblib and Pickle", "Persist trained models and reuse them in production code.", "ML Foundations", 30, "https://youtu.be/KfnhNlD8WZI"),
          lesson("ai-m1-l6", "Dummy Variables and One-Hot Encoding", "Handling categorical features for ML models.", "ML Foundations", 45, "https://youtu.be/9yl6-HEY7_s"),
          lesson("ai-m1-l7", "Training and Testing Data", "Train/test splits and why unseen-data evaluation matters.", "ML Foundations", 45, "https://youtu.be/fwY9Qv96DJY"),
          lesson("ai-m1-l8", "Logistic Regression – Binary Classification", "Classification fundamentals with logistic regression.", "ML Foundations", 60, "https://youtu.be/zM4VZR0px8E"),
          lesson("ai-m1-l9", "Logistic Regression – Multiclass Classification", "Extending classification to multiple classes.", "ML Foundations", 45, "https://youtu.be/J5bXOOmkopc"),
        ],
      },
      {
        id: "ai-m2",
        title: "Core Algorithms",
        summary: "Trees, SVM, forests, clustering, Naive Bayes and tuning.",
        lessons: [
          lesson("ai-m2-l1", "Decision Tree Algorithm", "How decision trees split data and make predictions.", "Core Algorithms", 45, "https://youtu.be/PHxYNGo8NcI"),
          lesson("ai-m2-l2", "Support Vector Machine (SVM)", "Max-margin classification and kernel intuition.", "Core Algorithms", 60, "https://youtu.be/FB5EdxAGxQg"),
          lesson("ai-m2-l3", "Random Forest Algorithm", "Ensemble learning with decision trees for better accuracy.", "Core Algorithms", 60, "https://youtu.be/ok2s1vV9XW0"),
          lesson("ai-m2-l4", "K-Fold Cross Validation", "Robust model evaluation with cross-validation.", "Core Algorithms", 45, "https://youtu.be/gJo0uNL-5Qw"),
          lesson("ai-m2-l5", "K-Means Clustering", "Unsupervised learning — grouping unlabeled data.", "Core Algorithms", 60, "https://youtu.be/EItlUEPCIzM"),
          lesson("ai-m2-l6", "Naive Bayes Classification", "Probabilistic classification and the Bayes theorem.", "Core Algorithms", 45, "https://youtu.be/PPeaRc-r1OI"),
          lesson("ai-m2-l7", "Naive Bayes – Part 2", "Advanced Naive Bayes techniques and applications.", "Core Algorithms", 45, "https://youtu.be/nHIUYwN-5rM"),
          lesson("ai-m2-l8", "Hyperparameter Tuning – GridSearchCV", "Systematic model tuning for best performance.", "Core Algorithms", 60, "https://youtu.be/HdlDYng8g9s"),
          lesson("ai-m2-l9", "Regularization Techniques", "L1/L2 regularization to prevent overfitting.", "Core Algorithms", 60, "https://youtu.be/VqKq78PVO9g"),
        ],
      },
      {
        id: "ai-m3",
        title: "Applied ML & Projects",
        summary: "Hands-on implementations, data science projects and deployment.",
        lessons: [
          lesson("ai-m3-l1", "Machine Learning – Additional Concepts", "More ML concepts and practical tips.", "Applied ML & Projects", 60, "https://youtu.be/CQveSaMyEwM"),
          lesson("ai-m3-l2", "Machine Learning – Practical Implementation", "End-to-end implementation walkthrough.", "Applied ML & Projects", 90, "https://youtu.be/8klqIM9UvAc"),
          lesson("ai-m3-l3", "Machine Learning – Advanced Concepts", "Advanced modeling techniques and best practices.", "Applied ML & Projects", 90, "https://youtu.be/B01qMFMAgUQ"),
          lesson("ai-m3-l4", "Machine Learning – Model Development", "Building and iterating on production-style models.", "Applied ML & Projects", 90, "https://youtu.be/RtrBtAKwcxQ"),
          lesson("ai-m3-l5", "Data Science Project – Introduction", "Capstone project kickoff — problem framing and data overview.", "Applied ML & Projects", 30, "https://youtu.be/rdfbcdP75KI"),
          lesson("ai-m3-l6", "Data Science Project – Data Preparation", "Cleaning and preparing the project dataset.", "Applied ML & Projects", 60, "https://youtu.be/_drqJ9SFCgU"),
          lesson("ai-m3-l7", "Data Science Project – Feature Engineering", "Creating meaningful features for better models.", "Applied ML & Projects", 60, "https://youtu.be/gMoJIH0prL4"),
          lesson("ai-m3-l8", "Data Science Project – Outlier Removal", "Detecting and handling outliers in real data.", "Applied ML & Projects", 45, "https://youtu.be/cbqZa_1vzcg"),
          lesson("ai-m3-l9", "Data Science Project – Model Building", "Training the final project model.", "Applied ML & Projects", 60, "https://youtu.be/oCiRv94GMEc"),
          lesson("ai-m3-l10", "Data Science Project – Python Flask Server", "Serving predictions through a Flask API.", "Applied ML & Projects", 60, "https://youtu.be/Q5JyawS8f5Q"),
          lesson("ai-m3-l11", "Deploying Machine Learning Models on AWS", "Deploy models on AWS for real-world use.", "Applied ML & Projects", 90, "https://youtu.be/rD2xumR98w8"),
          lesson("ai-m3-l12", "Deploying Machine Learning Models to Production (AWS)", "Production-grade deployment pipeline on AWS.", "Applied ML & Projects", 90, "https://youtu.be/q8NOmLD5pTU"),
        ],
      },
      {
        id: "ai-m4",
        title: "Computer Vision",
        summary: "Image classification — from data collection to trained models.",
        lessons: [
          lesson("ai-m4-l1", "Image Classification Project – Introduction", "Computer vision project overview and setup.", "Computer Vision", 30, "https://youtu.be/qWXXHjV3JHI"),
          lesson("ai-m4-l2", "Image Classification – Data Collection", "Gathering and organizing image datasets.", "Computer Vision", 60, "https://youtu.be/m1dQ38qDABw"),
          lesson("ai-m4-l3", "Image Classification – Data Cleaning", "Preparing and cleaning image data.", "Computer Vision", 60, "https://youtu.be/kwKfWBb6frs"),
          lesson("ai-m4-l4", "Image Classification – Feature Engineering", "Extracting features from images.", "Computer Vision", 60, "https://youtu.be/sWAPtaBZKBQ"),
          lesson("ai-m4-l5", "Image Classification – Training a Model", "Training the image classifier.", "Computer Vision", 60, "https://youtu.be/5Uc_m9CRWro"),
          lesson("ai-m4-l6", "Image Classification – Model Evaluation", "Measuring accuracy and tuning the classifier.", "Computer Vision", 60, "https://youtu.be/NtNl97LlpOk"),
          lesson("ai-m4-l7", "Image Classification – Practical Implementation", "End-to-end image classification app.", "Computer Vision", 90, "https://youtu.be/idMKTkfeo4A"),
          lesson("ai-m4-l8", "Image Classification – Advanced Implementation", "Advanced techniques for production CV systems.", "Computer Vision", 90, "https://youtu.be/W-PmvEeHioQ"),
        ],
      },
      {
        id: "ai-m5",
        title: "Capstone & Deployment",
        summary: "Final projects and model deployment.",
        lessons: [
          lesson("ai-m5-l1", "Machine Learning Project – Practical Implementation", "Complete practical ML project walkthrough.", "Capstone & Deployment", 90, "https://youtu.be/pYVScuY-GPk"),
          lesson("ai-m5-l2", "Machine Learning – Model Deployment", "Deploying trained models for real users.", "Capstone & Deployment", 60, "https://youtu.be/7sJaRHF03K8"),
          lesson("ai-m5-l3", "Machine Learning – Final Project", "The final capstone machine learning project.", "Capstone & Deployment", 90, "https://youtu.be/KFuEAGR3HS4"),
          lesson("ai-m5-l4", "Machine Learning – Additional Project Lesson", "Bonus project lesson and wrap-up.", "Capstone & Deployment", 60, "https://youtu.be/A3gClkblXK8"),
        ],
      },
    ],
  },
  {
    id: "data-science-analytics",
    slug: "data-science-analytics",
    title: "Data Science & Analytics",
    description: "Turn raw data into decisions — Excel, SQL, Python analytics, visualization and storytelling.",
    category: "Data & AI",
    instructor: "Rohit Verma",
    instructorRole: "Data Analyst",
    skillLevel: "Beginner",
    durationMinutes: 220,
    modules: [
      {
        id: "ds-m1",
        title: "Data Wrangling",
        summary: "Cleaning, merging and reshaping messy datasets.",
        lessons: [
          lesson("ds-m1-l1", "Data Science Fundamentals", "Introduction to data science — tools, workflow and career paths.", "Data Wrangling", 60, "https://youtu.be/4xgJJvfILlE"),
          lesson("ds-m1-l2", "Pandas Essentials", "DataFrames, series, filtering and aggregation with pandas.", "Data Wrangling", 45),
          lesson("ds-m1-l3", "SQL for Analysts", "Joins, aggregations and querying real-world data.", "Data Wrangling", 60),
        ],
      },
      {
        id: "ds-m2",
        title: "SQL & BI Tools",
        summary: "Queries, dashboards and visualization best practices.",
        lessons: [
          lesson("ds-m2-l1", "Exploratory Data Analysis", "Distributions, correlations and hypothesis checks.", "SQL & BI Tools", 60),
          lesson("ds-m2-l2", "Data Visualization", "Matplotlib, Seaborn and dashboard-friendly charts.", "SQL & BI Tools", 45),
          lesson("ds-m2-l3", "A/B Testing Basics", "Designing and reading experiments.", "SQL & BI Tools", 45),
        ],
      },
      {
        id: "ds-m3",
        title: "Python Analytics",
        summary: "Pandas, NumPy and automated reporting.",
        lessons: [
          lesson("ds-m3-l1", "Capstone: Sales Analytics", "Build a complete analytics project from scratch.", "Python Analytics", 90),
          lesson("ds-m3-l2", "Dashboarding with Looker/Power BI", "Turning insights into live dashboards.", "Python Analytics", 60),
          lesson("ds-m3-l3", "Communicating Insights", "Presenting findings to stakeholders effectively.", "Python Analytics", 30),
        ],
      },
    ],
  },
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
