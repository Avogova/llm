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
          lesson("fsd-m1-l1", "HTML & CSS Masterclass", "Master HTML & CSS by building 15 professional projects — layouts, flexbox, grid, animations and responsive design.", "Web Foundations", 900, "https://youtu.be/bWACo_pvKxg"),
          lesson("fsd-m1-l2", "Master Tailwind CSS", "Master Tailwind CSS and build 3 real-world projects with utility-first styling.", "Web Foundations", 180, "https://youtu.be/WvBnTJK7Khk"),
          lesson("fsd-m1-l3", "JavaScript & DOM", "From zero to full-stack JavaScript — variables, functions, DOM manipulation, ES6+ and projects.", "Web Foundations", 600, "https://youtu.be/H3XIJYEPdus"),
          lesson("fsd-m1-l4", "Data Structures & Algorithms", "Core DSA concepts in JavaScript — arrays, linked lists, trees, graphs and problem solving.", "Web Foundations", 339, "https://youtu.be/wBtPGnVnA9g"),
          lesson("fsd-m1-l5", "TypeScript Complete Course", "A deep dive from beginner to expert — types, generics, interfaces and real projects.", "Web Foundations", 240, "https://youtu.be/zeCDuo74uzA"),
        ],
      },
      {
        id: "fsd-m2",
        title: "Back-End & Databases",
        summary: "Databases, Node.js, Express, MongoDB and real-time sockets.",
        lessons: [
          lesson("fsd-m2-l1", "MySQL Mastery", "From beginner to monster level — schema design, queries, joins, indexes and administration.", "Back-End & Databases", 240, "https://youtu.be/h4R-nJbM_ac"),
          lesson("fsd-m2-l2", "Complete Node.js Bootcamp", "Unlock server-side JavaScript — modules, file system, npm, async programming and Express-ready skills.", "Back-End & Databases", 10740, "https://youtu.be/EsUL2bfKKLc"),
          lesson("fsd-m2-l3", "Express.js Mastery", "Build fast, scalable REST APIs with Express.js — routing, middleware, auth and error handling.", "Back-End & Databases", 300, "https://youtu.be/jn5MRu5ybH4"),
          lesson("fsd-m2-l4", "MongoDB & Mongoose", "NoSQL database mastery — collections, aggregation, Mongoose ODM and scalable app design.", "Back-End & Databases", 420, "https://youtu.be/xdbm7n9dWHM"),
          lesson("fsd-m2-l5", "Socket.IO Mastery", "Real-time web development — websockets, rooms, namespaces and live apps.", "Back-End & Databases", 300, "https://youtu.be/EtG0tv2a9Uw"),
          lesson("fsd-m2-l6", "MERN Stack Mastery", "Build a scalable full-stack app — MongoDB, Express, React, Node in one project.", "Back-End & Databases", 600, "https://youtu.be/Bd1EBSCu2os"),
        ],
      },
      {
        id: "fsd-m3",
        title: "Frontend Frameworks",
        summary: "React, Next.js, GraphQL, Vue and Svelte.",
        lessons: [
          lesson("fsd-m3-l1", "React 19 Monster Class", "50+ hours of React — hooks, TypeScript, state management, testing, design systems and projects.", "Frontend Frameworks", 7136, "https://youtu.be/M9O5AjEFzKw"),
          lesson("fsd-m3-l2", "Next.js — Part 1", "The biggest Next.js course on the internet — App Router, SSR, data fetching and deployment.", "Frontend Frameworks", 780, "https://youtu.be/QIDkK0FbXDc"),
          lesson("fsd-m3-l3", "Next.js 15 — Part 2", "Advanced Next.js 15 — server components, actions, caching and production patterns.", "Frontend Frameworks", 900, "https://youtu.be/kiPrrtclZOA"),
          lesson("fsd-m3-l4", "Next.js Animations Masterclass", "The real power of Motion.dev — scroll animations, transitions and micro-interactions.", "Frontend Frameworks", 240, "https://youtu.be/OkWWAgLSGkc"),
          lesson("fsd-m3-l5", "GraphQL Super Simplified", "GraphQL from scratch — queries, mutations, Apollo and when to use it.", "Frontend Frameworks", 180, "https://youtu.be/6qL9KbTXtns"),
          lesson("fsd-m3-l6", "Vue.js Complete Course", "Vue 3 essentials and 10 projects — composition API, Pinia and ecosystem.", "Frontend Frameworks", 480, "https://youtu.be/ymXJlPeM-qI"),
          lesson("fsd-m3-l7", "Svelte 5 Complete Course", "Modern Svelte 5 — runes, stores and building fast reactive UIs.", "Frontend Frameworks", 360, "https://youtu.be/I9OL8WaZ8cU"),
        ],
      },
      {
        id: "fsd-m4",
        title: "Mobile & Tooling",
        summary: "React Native, editor mastery and extra projects.",
        lessons: [
          lesson("fsd-m4-l1", "React Native 2024", "Pixel Native — build mobile apps with Expo, Expo Router, TypeScript and Zustand.", "Mobile & Tooling", 480, "https://youtu.be/a_SthPXtV6c"),
          lesson("fsd-m4-l2", "VS Code Mastery", "Beginner to advanced tips and hacks for professional web development.", "Mobile & Tooling", 180, "https://youtu.be/Xwuhoh1UEuk"),
          lesson("fsd-m4-l3", "YouTube Data API Projects", "Master the YouTube API by building 10 real-world projects.", "Mobile & Tooling", 420),
          lesson("fsd-m4-l4", "Mega Playlist — All Lessons", "The complete web development mega playlist — every course in one continuous player.", "Mobile & Tooling", 10760),
        ],
      },
      {
        id: "fsd-m5",
        title: "Recorded Classes — November Batch",
        summary: "Live class recordings from the November batch — HTML, CSS, JavaScript and DOM.",
        lessons: [
          lesson("fsd-m5-l1", "Class 1: Course Introduction", "Recorded class — introduction to the Full Stack Development program and what you will learn.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/17rCfd-JAWKfliWsn45CzMJ49hJ3fgBaE/view"),
          lesson("fsd-m5-l2", "Class 2: HTML", "Recorded class — HTML fundamentals and building web pages.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1Bc_EOmP7zdDrP2JojWlljiuubXrJY3NE/view"),
          lesson("fsd-m5-l3", "Class 3: CSS Basics", "Recorded class — styling web pages with CSS.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1gc5xc1dJHnoaesA_Hh_dPyw-R9l1OduZ/view"),
          lesson("fsd-m5-l4", "Class 4: CSS Properties", "Recorded class — working with CSS properties.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1CLRdMS1uwiF3v6h0SyraNH3Yvr_ntu6v/view"),
          lesson("fsd-m5-l5", "Class 5: CSS Text Properties", "Recorded class — typography and text styling in CSS.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1ND20GBqI8amcVYpiqWEhc0wNtrxewq5M/view"),
          lesson("fsd-m5-l6", "Class 6: CSS Display Property", "Recorded class — layout with the CSS display property.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/13P2WdK8eDnJpa5yWteTs73oCKkIpRGgT/view"),
          lesson("fsd-m5-l7", "Class 7: JavaScript Introduction", "Recorded class — JavaScript basics: variables, data types and syntax.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1hlD3fhSSkOFHEqUTSNq2bm2FS9wfMs6O/view"),
          lesson("fsd-m5-l8", "Class 8: JavaScript Operators", "Recorded class — arithmetic, comparison and logical operators in JavaScript.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1-8Qw2Stu4bjYFNoCUmcYNiWDW2y7qtPX/view"),
          lesson("fsd-m5-l9", "Class 9: Conditional Statements", "Recorded class — if/else, switch and conditional logic in JavaScript.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/16czPsm7S1bp8aIjLtcN4_PDgdVLyiTS9/view"),
          lesson("fsd-m5-l10", "Class 10: DOM Manipulation", "Recorded class — Document Object Model and dynamic web pages.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1cuK27hfwdXrPOFwQjlcUgPgJZyocRKs7/view"),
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
        title: "Data Analytics Foundations",
        summary: "Career roadmap, Python and Excel for data analytics.",
        lessons: [
          lesson("ds-m1-l1", "Data Science Fundamentals", "Introduction to data science — tools, workflow and career paths.", "Data Analytics Foundations", 60, "https://youtu.be/4xgJJvfILlE"),
          lesson("ds-m1-l2", "How I Would Learn to Be a Data Analyst", "A practical roadmap for becoming a data analyst — skills, tools and projects.", "Data Analytics Foundations", 60, "https://youtu.be/TFFzNjWkhDk"),
          lesson("ds-m1-l3", "Python for Data Analytics", "Full course for beginners — pandas, NumPy and data manipulation.", "Data Analytics Foundations", 180, "https://youtu.be/wUSDVGivd-8"),
          lesson("ds-m1-l4", "Excel for Data Analytics", "Full course for beginners — formulas, pivot tables and dashboards in Excel.", "Data Analytics Foundations", 180, "https://youtu.be/pCJ15nGFgVg"),
        ],
      },
      {
        id: "ds-m2",
        title: "SQL & BI Tools",
        summary: "SQL from scratch to intermediate, plus Power BI dashboards.",
        lessons: [
          lesson("ds-m2-l1", "SQL for Data Analytics – Learn SQL in 4 Hours", "Complete SQL course — queries, joins, aggregations and analytics use cases.", "SQL & BI Tools", 240, "https://youtu.be/7mz73uXD9DA"),
          lesson("ds-m2-l2", "SQL for Data Analytics – Intermediate + Project", "Intermediate SQL techniques and a hands-on analytics project.", "SQL & BI Tools", 180, "https://youtu.be/QKIGsShyEsQ"),
          lesson("ds-m2-l3", "Power BI for Data Analytics", "Full course for beginners — connecting data, modeling and building dashboards.", "SQL & BI Tools", 240, "https://youtu.be/FwjaHCVNBWA"),
        ],
      },
      {
        id: "ds-m3",
        title: "AI-Assisted Analytics",
        summary: "ChatGPT, Claude and dbt for modern data workflows.",
        lessons: [
          lesson("ds-m3-l1", "ChatGPT for Data Analytics", "Full course — using ChatGPT for SQL, formulas, EDA and insight generation.", "AI-Assisted Analytics", 120, "https://youtu.be/uhyMqbZI6rM"),
          lesson("ds-m3-l2", "dbt for Data Analytics & Engineering", "Full course with 2 projects — transformations, models and testing.", "AI-Assisted Analytics", 240, "https://youtu.be/1Bf049kXV2g"),
          lesson("ds-m3-l3", "Claude Code for Beginners", "Full tutorial — using Claude Code to build and analyze data projects.", "AI-Assisted Analytics", 90, "https://youtu.be/M4AEsP5EX4Y"),
          lesson("ds-m3-l4", "Claude Data Tutorial: Dashboard Fast", "Build a data dashboard quickly with Claude.", "AI-Assisted Analytics", 60, "https://youtu.be/wO6udNSG_Ic"),
        ],
      },
    ],
  },
  {
    id: "aws-cloud",
    slug: "aws-cloud",
    title: "AWS & Cloud Computing",
    description: "Core AWS services, IAM, EC2, S3, RDS and architecting resilient cloud workloads.",
    category: "Cloud",
    instructor: "Vikram Nair",
    instructorRole: "AWS Solutions Architect",
    skillLevel: "Intermediate",
    durationMinutes: 260,
    modules: [
      {
        id: "aws-m1",
        title: "Cloud Fundamentals",
        summary: "IaaS/PaaS/SaaS, regions, AZs and the AWS shared model.",
        lessons: [
          lesson("aws-m1-l1", "AWS Essentials", "Introduction to AWS — core services, regions, IAM and your first cloud deployment.", "Cloud Fundamentals", 90, "https://youtu.be/k1RI5locZE4"),
          lesson("aws-m1-l2", "EC2 & Compute", "Virtual machines, instance types and auto-scaling basics.", "Cloud Fundamentals", 60),
          lesson("aws-m1-l3", "S3 & Storage", "Object storage, buckets, lifecycle policies and CDN basics.", "Cloud Fundamentals", 60),
        ],
      },
      {
        id: "aws-m2",
        title: "Core AWS Services",
        summary: "EC2, S3, RDS, IAM and cost basics.",
        lessons: [
          lesson("aws-m2-l1", "RDS & Databases", "Managed databases on AWS — provisioning, backups and read replicas.", "Core AWS Services", 60),
          lesson("aws-m2-l2", "IAM & Security", "Users, roles, policies and securing AWS accounts.", "Core AWS Services", 60),
          lesson("aws-m2-l3", "Cost Optimization", "Pricing models, budgets and right-sizing resources.", "Core AWS Services", 45),
        ],
      },
      {
        id: "aws-m3",
        title: "Architecture Patterns",
        summary: "High availability, auto-scaling and Well-Architected.",
        lessons: [
          lesson("aws-m3-l1", "High Availability Design", "Multi-AZ architectures and fault tolerance.", "Architecture Patterns", 60),
          lesson("aws-m3-l2", "Auto-Scaling & Load Balancing", "ELB, target groups and scaling policies.", "Architecture Patterns", 60),
          lesson("aws-m3-l3", "Well-Architected Framework", "The six pillars and reviewing real architectures.", "Architecture Patterns", 45),
        ],
      },
    ],
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    description: "CI/CD pipelines, containers, Kubernetes and infrastructure-as-code for fast, safe releases.",
    category: "Cloud",
    instructor: "Anita Desai",
    instructorRole: "DevOps Engineer",
    skillLevel: "Intermediate",
    durationMinutes: 600,
    modules: [
      {
        id: "do-m1",
        title: "DevOps Foundations",
        summary: "DevOps culture, Git, networking, Linux and YAML.",
        lessons: [
          lesson("do-m1-l1", "Introduction to DevOps", "DevOps Bootcamp intro — culture, tools and the deployment pipeline.", "DevOps Foundations", 30, "https://youtu.be/ZbG0c87wcM8"),
          lesson("do-m1-l2", "Complete Git and GitHub Tutorial", "Version control essentials — branching, merging, PRs and collaboration.", "DevOps Foundations", 60, "https://youtu.be/apGV9Kg7ics"),
          lesson("do-m1-l3", "Computer Networking Full Course", "OSI model deep dive with real-life examples — must-know for DevOps.", "DevOps Foundations", 240, "https://youtu.be/IPvYjXCsTg8"),
          lesson("do-m1-l4", "Introduction to Linux & Terminal Commands", "Shell basics every DevOps engineer needs.", "DevOps Foundations", 60, "https://youtu.be/iwolPf6kN-k"),
          lesson("do-m1-l5", "Complete YAML Course", "Beginner to advanced YAML for DevOps configs and pipelines.", "DevOps Foundations", 90, "https://youtu.be/IA90BTozdow"),
        ],
      },
      {
        id: "do-m2",
        title: "Containers & Orchestration",
        summary: "Docker containers and Kubernetes architecture.",
        lessons: [
          lesson("do-m2-l1", "Docker Tutorial for Beginners", "Introduction to containers — images, containers and Dockerfile.", "Containers & Orchestration", 60, "https://youtu.be/17Bl31rlnRM"),
          lesson("do-m2-l2", "Kubernetes Tutorial for Beginners", "K8s architecture simplified — pods, deployments, services.", "Containers & Orchestration", 60, "https://youtu.be/KVBON1lA9N8"),
        ],
      },
      {
        id: "do-m3",
        title: "CI/CD & Workflows",
        summary: "Pipelines, orchestration and automation.",
        lessons: [
          lesson("do-m3-l1", "DevOps Bootcamp – Additional Concepts", "More DevOps concepts — monitoring, logging and reliability.", "CI/CD & Workflows", 60, "https://youtu.be/8YLsQIG2Svo"),
          lesson("do-m3-l2", "What Is CI/CD?", "Continuous Integration and Continuous Delivery explained.", "CI/CD & Workflows", 30, "https://youtu.be/62N8UiWUdQo"),
          lesson("do-m3-l3", "Kestra Tutorial – Workflow Orchestration", "Orchestrate data and DevOps workflows with Kestra.", "CI/CD & Workflows", 60, "https://youtu.be/QaPPSWHgd8c"),
        ],
      },
    ],
  },
  {
    id: "cyber-security",
    slug: "cyber-security",
    title: "Cyber Security",
    description: "Threat modelling, network defence, secure coding practices and incident response — including Harvard CS50 Cybersecurity lectures.",
    category: "Security",
    instructor: "Farhan Sheikh",
    instructorRole: "Security Consultant",
    skillLevel: "Intermediate",
    durationMinutes: 270,
    modules: [
      {
        id: "sec-m1",
        title: "Security Foundations",
        summary: "CIA triad, threat actors and risk assessment.",
        lessons: [
          lesson("sec-m1-l1", "Cybersecurity – Introduction", "What cybersecurity is, why it matters and how to get started.", "Security Foundations", 30, "https://youtu.be/kmJlnUfMd7I"),
          lesson("sec-m1-l2", "CS50 Cybersecurity – Course Introduction", "Harvard CS50 Cybersecurity overview — topics, tools and course structure.", "Security Foundations", 20, "https://youtu.be/X3DVaMnl5n8"),
          lesson("sec-m1-l3", "CS50 Cybersecurity – Lecture 0: Securing Accounts", "Passwords, multi-factor authentication and protecting your digital identity.", "Security Foundations", 60, "https://youtu.be/kUovJpWqEMk"),
          lesson("sec-m1-l4", "Cybersecurity – Security Fundamentals", "Core security concepts — CIA triad, threats and defence basics.", "Security Foundations", 45, "https://youtu.be/9phdZjF8qOk"),
        ],
      },
      {
        id: "sec-m2",
        title: "Network & Web Security",
        summary: "Firewalls, TLS, secure software and privacy tools.",
        lessons: [
          lesson("sec-m2-l1", "CS50 Cybersecurity – Lecture 3: Securing Software", "Writing secure code — common vulnerabilities and how to prevent them.", "Network & Web Security", 60, "https://youtu.be/5rsKrTh3fAo"),
          lesson("sec-m2-l2", "VPNs – Virtual Private Networks Explained", "How VPNs work, when to use them and choosing a trustworthy provider.", "Network & Web Security", 30, "https://youtu.be/6IeqJtudKnk"),
        ],
      },
      {
        id: "sec-m3",
        title: "Incident Response",
        summary: "Logging, forensics basics and playbooks.",
        lessons: [
          lesson("sec-m3-l1", "Incident Response Overview", "What to do when a security incident occurs — detection, containment and recovery.", "Incident Response", 60),
          lesson("sec-m3-l2", "Security Logging & Monitoring", "Logs, alerts and spotting suspicious activity early.", "Incident Response", 60),
          lesson("sec-m3-l3", "Forensics Basics & Playbooks", "Collecting evidence and building an incident response plan.", "Incident Response", 60),
        ],
      },
      {
        id: "sec-m4",
        title: "Recorded Classes — November Batch",
        summary: "Live class recordings from the November batch — security concepts, passwords and cyber security fundamentals.",
        lessons: [
          lesson("sec-m4-l1", "Class 1: Introduction to Cyber Security", "Recorded class — what cyber security is and why it matters.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1S8up-8SibzgEMCPgeXwKIx7G3BAvFszA/view"),
          lesson("sec-m4-l2", "Class 2: Security Concepts", "Recorded class — core security concepts and principles.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/13ul8CqREmj441b5I9r1Ia_-ofC_Y8Elf/view"),
          lesson("sec-m4-l3", "Class 3: Password Protection", "Recorded class — creating and managing strong passwords.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1fpU3iSXBFYxpy7WTeQiKs4YnpEJa32AM/view"),
          lesson("sec-m4-l4", "Class 4: Cyber Security — Part 2", "Recorded class — cyber security concepts continued.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1hetb1V07qT49rW1bn4ySG0ID4FRBVAc_/view"),
          lesson("sec-m4-l5", "Class 5: Cyber Security — Part 3", "Recorded class — advanced cyber security topics.", "Recorded Classes — November Batch", 60, "https://drive.google.com/file/d/1V_4fwxsfYm0J9UUPvB1aoKY3oWC2R9AK/view"),
        ],
      },
    ],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description: "User research, wireframing, design systems and usability testing — Ansh Mehra's UX/UI design course library.",
    category: "Design",
    instructor: "Ansh Mehra",
    instructorRole: "UX/UI Designer & Educator",
    skillLevel: "Beginner",
    durationMinutes: 1200,
    modules: [
      {
        id: "ux-m1",
        title: "Career & Foundations",
        summary: "Breaking into UX design and building the right mindset.",
        lessons: [
          lesson("ux-m1-l1", "How to Get Ahead of 99% of Product Designers", "Start today — habits and strategies that separate top designers.", "Career & Foundations", 20, "https://youtu.be/21FqZhZsi_U"),
          lesson("ux-m1-l2", "UX/UI Design Course – Episode 1", "Course introduction — what you'll learn and how the program works.", "Career & Foundations", 15, "https://youtu.be/Lp2cgMZaXKU"),
          lesson("ux-m1-l3", "How to Grow as a UX Designer", "Full beginner course — growth mindset and core UX skills.", "Career & Foundations", 20, "https://youtu.be/w3rdb0EVqk8"),
          lesson("ux-m1-l4", "Becoming a Better UX Designer", "Practical techniques to level up your design practice.", "Career & Foundations", 20, "https://youtu.be/1HchRkwGNU4"),
        ],
      },
      {
        id: "ux-m2",
        title: "UX Design Process & Portfolio",
        summary: "Designing real projects and landing your first UX job.",
        lessons: [
          lesson("ux-m2-l1", "How to Design Apps for a UX Project", "Step-by-step app design process for portfolio projects.", "UX Design Process & Portfolio", 20, "https://youtu.be/1YAMqiDr_Y8"),
          lesson("ux-m2-l2", "Insider Tips to Getting a High-Paying UX Designer Job", "Negotiation and positioning tips for top UX salaries.", "UX Design Process & Portfolio", 20, "https://youtu.be/Cx0l9oLYZt0"),
          lesson("ux-m2-l3", "Getting a Well Paid UX Design Job", "Strategies for landing a high-paying UX role.", "UX Design Process & Portfolio", 20, "https://youtu.be/rKjAsK_1Yfs"),
          lesson("ux-m2-l4", "My First UX Design Job", "Real story — how the first UX job was landed.", "UX Design Process & Portfolio", 20, "https://youtu.be/XaK9r78KlNE"),
          lesson("ux-m2-l5", "How to Pitch Yourself", "Presenting your work and selling yourself to employers.", "UX Design Process & Portfolio", 20, "https://youtu.be/uKgl8pJzC0E"),
          lesson("ux-m2-l6", "I Redesigned IRCTC App", "Product design case study — redesigning a real-world app.", "UX Design Process & Portfolio", 20, "https://youtu.be/2f57yfJPmQA"),
          lesson("ux-m2-l7", "What Are Spatial Design Experiences?", "Exploring spatial design and immersive UX.", "UX Design Process & Portfolio", 20, "https://youtu.be/-wskOwu4irM"),
        ],
      },
      {
        id: "ux-m3",
        title: "UI Craft & Figma Mastery",
        summary: "Colour systems, typography, Figma workflows and plugins.",
        lessons: [
          lesson("ux-m3-l1", "UI Colour Systems", "Building systematic colour palettes for web and app UI.", "UI Craft & Figma Mastery", 20, "https://youtu.be/2AgZlt_5Bqw"),
          lesson("ux-m3-l2", "Basics of Web and App UI Typography", "Typography fundamentals for digital interfaces.", "UI Craft & Figma Mastery", 20, "https://youtu.be/IwcXbUCaw1U"),
          lesson("ux-m3-l3", "Figma: Type Styles & UI Typography Systems", "Type styles and typography systems in Figma.", "UI Craft & Figma Mastery", 20, "https://youtu.be/HQvOF7TK7hg"),
          lesson("ux-m3-l4", "Web Design on Figma", "Designing websites in Figma — layouts, components and handoff.", "UI Craft & Figma Mastery", 20, "https://youtu.be/na0b3WrZnH8"),
          lesson("ux-m3-l5", "UI Button Systems in Figma", "Designing scalable button systems and component libraries.", "UI Craft & Figma Mastery", 20, "https://youtu.be/zlnTwSeD_II"),
          lesson("ux-m3-l6", "Figma Shortcuts", "Speed up your workflow with essential Figma shortcuts.", "UI Craft & Figma Mastery", 15, "https://youtu.be/xTDEaSwMR6k"),
          lesson("ux-m3-l7", "Best Figma Plugins", "Must-have plugins that supercharge Figma.", "UI Craft & Figma Mastery", 15, "https://youtu.be/0Y_KjboRuD8"),
          lesson("ux-m3-l8", "UX Resources from Apple, Google & Figma", "Official design resources and inspiration libraries.", "UI Craft & Figma Mastery", 15, "https://youtu.be/FcKu8btl3OM"),
        ],
      },
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "SEO, performance ads, content strategy and analytics — Edureka's complete digital marketing course library.",
    category: "Marketing",
    instructor: "Edureka",
    instructorRole: "Digital Marketing Training",
    skillLevel: "Beginner",
    durationMinutes: 1200,
    modules: [
      {
        id: "mkt-m1",
        title: "Digital Marketing Foundations",
        summary: "What digital marketing is, career paths and full courses.",
        lessons: [
          lesson("mkt-m1-l1", "What Is Digital Marketing?", "Digital marketing tutorial for beginners — core concepts explained.", "Digital Marketing Foundations", 30, "https://youtu.be/s7sUDQni0LI"),
          lesson("mkt-m1-l2", "Digital Marketing Tutorial For Beginners", "What is digital marketing — beginner-friendly overview.", "Digital Marketing Foundations", 30, "https://youtu.be/H7AjSPA74Uk"),
          lesson("mkt-m1-l3", "All About Digital Marketing – Simply Explained", "The complete picture of digital marketing in simple terms.", "Digital Marketing Foundations", 20, "https://youtu.be/izO7HFvXzL8"),
          lesson("mkt-m1-l4", "How to Become a Digital Marketer", "Roadmap for digital marketers — skills, steps and timeline.", "Digital Marketing Foundations", 30, "https://youtu.be/RPw51rZwKkM"),
          lesson("mkt-m1-l5", "Digital Marketing Full Course – 10 Hours", "Complete 10-hour digital marketing course for beginners.", "Digital Marketing Foundations", 600, "https://youtu.be/nkNHn0VqVBA"),
          lesson("mkt-m1-l6", "Digital Marketing Course in 7 Hours", "Condensed 7-hour digital marketing tutorial.", "Digital Marketing Foundations", 420, "https://youtu.be/hiEb1m7CXH4"),
          lesson("mkt-m1-l7", "Digital Marketing Career – Jobs, Salary and Future", "Career prospects, salary ranges and industry future.", "Digital Marketing Foundations", 30, "https://youtu.be/4iRMqllBzto"),
          lesson("mkt-m1-l8", "Life in a Digital Marketing Career", "Roles and responsibilities of a digital marketer.", "Digital Marketing Foundations", 20, "https://youtu.be/Ip3dRONPuTE"),
          lesson("mkt-m1-l9", "Top 10 Reasons to Learn Digital Marketing in 2024", "Why digital marketing is one of the best careers to learn.", "Digital Marketing Foundations", 20, "https://youtu.be/phPCkkWT76k"),
          lesson("mkt-m1-l10", "Top Digital Marketing Skills", "Essential skills every digital marketer needs.", "Digital Marketing Foundations", 2, "https://youtu.be/54p5cXVKsg0"),
          lesson("mkt-m1-l11", "How to Learn Digital Marketing", "Digital marketing career path — where to start and how to progress.", "Digital Marketing Foundations", 20, "https://youtu.be/db_Mldi9elo"),
          lesson("mkt-m1-l12", "How To Become A Digital Marketing Influencer", "Building an influencer career in digital marketing.", "Digital Marketing Foundations", 60, "https://youtu.be/585b80lJV7A"),
        ],
      },
      {
        id: "mkt-m2",
        title: "SEO Mastery",
        summary: "On-page, off-page SEO, WordPress and interview prep.",
        lessons: [
          lesson("mkt-m2-l1", "SEO Tutorial For Beginners", "Learn SEO step by step — from basics to ranking strategies.", "SEO Mastery", 60, "https://youtu.be/MRVd366Pm1k"),
          lesson("mkt-m2-l2", "What is Off-Page SEO", "Off-page SEO techniques explained.", "SEO Mastery", 30, "https://youtu.be/YANx-bqH4dY"),
          lesson("mkt-m2-l3", "Off-Page vs On-Page SEO Techniques", "Comparing on-page and off-page SEO strategies.", "SEO Mastery", 30, "https://youtu.be/9Zp9cSyOkkY"),
          lesson("mkt-m2-l4", "SEO Tips & Tricks", "SEO secrets to rank in search results.", "SEO Mastery", 30, "https://youtu.be/20KrGzMYcKg"),
          lesson("mkt-m2-l5", "Yoast SEO Tutorial 2024", "Yoast SEO plugin for WordPress — configuration and optimization.", "SEO Mastery", 45, "https://youtu.be/xYyleGvGIpM"),
          lesson("mkt-m2-l6", "Top 50 SEO Interview Questions & Answers", "SEO interview preparation — common questions and answers.", "SEO Mastery", 45, "https://youtu.be/nWeXuAdOfOU"),
        ],
      },
      {
        id: "mkt-m3",
        title: "Strategy, Social & Interviews",
        summary: "Marketing plans, social media, data-driven marketing and interview prep.",
        lessons: [
          lesson("mkt-m3-l1", "How to Create a Digital Marketing Strategy?", "Building a digital marketing strategy from scratch.", "Strategy, Social & Interviews", 30, "https://youtu.be/sDoFp1vi4nY"),
          lesson("mkt-m3-l2", "Digital Marketing Plan", "Digital marketing best practices and planning.", "Strategy, Social & Interviews", 30, "https://youtu.be/_zOdZ65Gbr4"),
          lesson("mkt-m3-l3", "Social Media Marketing Tutorial", "Social media marketing tools, tips and strategies.", "Strategy, Social & Interviews", 45, "https://youtu.be/dqaIqlgNyKw"),
          lesson("mkt-m3-l4", "What is Data-Driven Marketing", "Using data to drive marketing decisions.", "Strategy, Social & Interviews", 30, "https://youtu.be/nn8LuMr30Vk"),
          lesson("mkt-m3-l5", "Top 50 Digital Marketing Interview Questions", "Digital marketing interview questions and answers.", "Strategy, Social & Interviews", 45, "https://youtu.be/5Q7xmmzHV8k"),
        ],
      },
    ],
  },
  {
    id: "business-development",
    slug: "business-development",
    title: "Business Development",
    description: "Sales prospecting, lead generation and business development skills — Patrick Dang's complete video library.",
    category: "Business",
    instructor: "Patrick Dang",
    instructorRole: "Business Development Educator",
    skillLevel: "Intermediate",
    durationMinutes: 1200,
    modules: [
      {
        id: "bd-m1",
        title: "BD Foundations",
        summary: "What business development is and the roles involved.",
        lessons: [
          lesson("bd-m1-l1", "What Is Business Development?", "Business development explained — roles, goals and impact.", "BD Foundations", 15, "https://youtu.be/ywMM2lceNyA"),
          lesson("bd-m1-l2", "Business Development and Sales: Keys To Succeed", "Key principles for succeeding in BD and sales.", "BD Foundations", 15, "https://youtu.be/2M6WiAA1dUg"),
          lesson("bd-m1-l3", "The 7 Keys to Business Development", "Seven essential keys to business development success.", "BD Foundations", 15, "https://youtu.be/kcFFZdzGKfE"),
          lesson("bd-m1-l4", "What Is Sales Prospecting?", "Sales prospecting fundamentals for BD and B2B sales.", "BD Foundations", 15, "https://youtu.be/w51urZaOJ4k"),
          lesson("bd-m1-l5", "What Is a Business Development Executive?", "The BDE role — responsibilities and career path.", "BD Foundations", 15, "https://youtu.be/XAJMPvxs2Aw"),
          lesson("bd-m1-l6", "What Is a Sales & Business Development Representative?", "SDR & BDR roles explained.", "BD Foundations", 15, "https://youtu.be/ZK9LB8zm3qM"),
          lesson("bd-m1-l7", "Sales Organization Explained", "Account Executive, Account Manager, Sales & BD — how sales orgs work.", "BD Foundations", 15, "https://youtu.be/ZascaVipdMc"),
        ],
      },
      {
        id: "bd-m2",
        title: "Prospecting & Lead Generation",
        summary: "Finding and converting leads through multiple channels.",
        lessons: [
          lesson("bd-m2-l1", "Business Development Secrets – 3 Strategies", "Three proven business development strategies.", "Prospecting & Lead Generation", 15, "https://youtu.be/hIK09QyGHmU"),
          lesson("bd-m2-l2", "7 Keys to Lead Generation & Sales Prospecting", "Seven keys to generating leads for BD and B2B sales.", "Prospecting & Lead Generation", 15, "https://youtu.be/fFzJ-cq5VOg"),
          lesson("bd-m2-l3", "Sales Prospecting For B2B Sales & Business Development", "B2B prospecting strategies that work.", "Prospecting & Lead Generation", 15, "https://youtu.be/554iUA81fu4"),
          lesson("bd-m2-l4", "Sales Prospecting – Cold Email, LinkedIn & Cold Call", "Multi-channel prospecting: cold email, LinkedIn and cold calling.", "Prospecting & Lead Generation", 15, "https://youtu.be/M10-HxJMcjg"),
          lesson("bd-m2-l5", "The Ultimate Guide To Sales Prospecting & Lead Generation", "Complete guide to prospecting and lead generation for B2B.", "Prospecting & Lead Generation", 15, "https://youtu.be/bUY2xQg-rk8"),
          lesson("bd-m2-l6", "Sales Prospecting For Business Development", "Prospecting techniques specifically for business development.", "Prospecting & Lead Generation", 15, "https://youtu.be/B0CzNXi4UVc"),
          lesson("bd-m2-l7", "Business Development Strategies – Prospecting", "Prospecting-focused BD strategies for growth.", "Prospecting & Lead Generation", 15, "https://youtu.be/48INqkvbHOA"),
        ],
      },
      {
        id: "bd-m3",
        title: "Skills, Psychology & Career",
        summary: "Must-have skills, selling psychology, mistakes and day-in-the-life.",
        lessons: [
          lesson("bd-m3-l1", "Business Development Skills – 3 Skills You Must Have", "Three essential skills for BD success.", "Skills, Psychology & Career", 15, "https://youtu.be/omdhRaLG-Ew"),
          lesson("bd-m3-l2", "3 Most Important Skills In Business Development", "The top three skills every BD professional needs.", "Skills, Psychology & Career", 15, "https://youtu.be/xKkV0n28UwY"),
          lesson("bd-m3-l3", "The Psychology of Selling", "7 keys to sales and business development psychology.", "Skills, Psychology & Career", 15, "https://youtu.be/SJkxUqH_7y8"),
          lesson("bd-m3-l4", "Top Business Development Mistakes to Avoid", "Common BD mistakes and how to avoid them.", "Skills, Psychology & Career", 15, "https://youtu.be/foZiKs3yNGI"),
          lesson("bd-m3-l5", "5 B2B Sales & Business Development Mistakes", "Five costly mistakes in B2B sales and BD.", "Skills, Psychology & Career", 15, "https://youtu.be/SbhbHQMj5xk"),
          lesson("bd-m3-l6", "Pokémon – Business Development Strategies", "BD strategy case study — Pokémon's franchise growth.", "Skills, Psychology & Career", 15, "https://youtu.be/WuM3MiyO5-8"),
          lesson("bd-m3-l7", "Business Development vs. B2B Sales", "How BD differs from B2B sales — roles and focus.", "Skills, Psychology & Career", 15, "https://youtu.be/rN006usKBb0"),
          lesson("bd-m3-l8", "Day In The Life In Business Development", "A typical day for a business development professional.", "Skills, Psychology & Career", 15, "https://youtu.be/9Bv4SpFY6tM"),
          lesson("bd-m3-l9", "Day In The Life In Sales & Business Development", "Daily life of an SDR/BDR in sales and BD.", "Skills, Psychology & Career", 15, "https://youtu.be/QL95FgPtTZc"),
        ],
      },
    ],
  },
  {
    id: "hr-operations",
    slug: "hr-operations",
    title: "HR & Operations",
    description: "Recruitment, employee lifecycle, HR operations and compliance — EzyIntern's 15-day HR & Operations course.",
    category: "Business",
    instructor: "EzyIntern",
    instructorRole: "UGC NET Management – HR & Operations",
    skillLevel: "Beginner",
    durationMinutes: 1200,
    modules: [
      {
        id: "hr-m1",
        title: "HR Foundations & Talent",
        summary: "Days 1–5: HR intro, planning, recruitment, selection and onboarding.",
        lessons: [
          lesson("hr-m1-l1", "Day 1: Introduction to HR & HR Operations", "HR fundamentals and the role of HR operations.", "HR Foundations & Talent", 60, "https://youtu.be/lNbpbUlQzYs"),
          lesson("hr-m1-l2", "Day 2: HR Planning, Job Analysis & Job Description", "Workforce planning, job analysis and writing JDs.", "HR Foundations & Talent", 60, "https://youtu.be/kE7NVqrGTaU"),
          lesson("hr-m1-l3", "Day 3: Recruitment & Sourcing", "Sourcing strategies, channels and recruitment pipelines.", "HR Foundations & Talent", 60, "https://youtu.be/5iCm3eaE8Y4"),
          lesson("hr-m1-l4", "Day 4: Selection, Interviewing & Background Verification", "Interview techniques, assessments and BGV.", "HR Foundations & Talent", 60, "https://youtu.be/u7cHYfW-i8E"),
          lesson("hr-m1-l5", "Day 5: Onboarding & Induction", "New-hire onboarding, induction programs and first-90-days.", "HR Foundations & Talent", 60, "https://youtu.be/TauWwgnxnZA"),
        ],
      },
      {
        id: "hr-m2",
        title: "Employee Lifecycle",
        summary: "Days 6–10: training, performance, compensation, engagement and relations.",
        lessons: [
          lesson("hr-m2-l1", "Day 6: Training & Development", "L&D programs, skills mapping and growth paths.", "Employee Lifecycle", 60, "https://youtu.be/Mznczb-EJRg"),
          lesson("hr-m2-l2", "Day 7: Performance Management & Appraisal", "KRA/KPI setting, reviews and appraisal cycles.", "Employee Lifecycle", 60, "https://youtu.be/wu-5vp0iwgc"),
          lesson("hr-m2-l3", "Day 8: Compensation & Benefits", "Salary structures, CTC components and benefits design.", "Employee Lifecycle", 60, "https://youtu.be/T3xpKCqeQOo"),
          lesson("hr-m2-l4", "Day 9: Employee Engagement & Retention", "Engagement drivers, stay interviews and retention strategies.", "Employee Lifecycle", 60, "https://youtu.be/yQZKOI9E6AA"),
          lesson("hr-m2-l5", "Day 10: Employee Relations & Grievance Handling", "Workplace relations, conflict resolution and grievance processes.", "Employee Lifecycle", 60, "https://youtu.be/4qgscE9wgJc"),
        ],
      },
      {
        id: "hr-m3",
        title: "HR Operations & Compliance",
        summary: "Days 11–15: labour laws, policies, payroll, operations and HR tech.",
        lessons: [
          lesson("hr-m3-l1", "Day 11: Labour Laws & Compliance", "Key Indian labour laws and compliance requirements.", "HR Operations & Compliance", 60, "https://youtu.be/O4oTE8OH92k"),
          lesson("hr-m3-l2", "Day 12: HR Policies & Documentation", "Policy framework, handbooks and documentation.", "HR Operations & Compliance", 60, "https://youtu.be/KPoQj-ZiWHk"),
          lesson("hr-m3-l3", "Day 13: Payroll Management & HR Analytics", "Payroll processing, statutory deductions and HR metrics.", "HR Operations & Compliance", 60, "https://youtu.be/Gl-R5QNAWkg"),
          lesson("hr-m3-l4", "Day 14: HR Operations & Administration", "Day-to-day HR ops, records and process efficiency.", "HR Operations & Compliance", 60, "https://youtu.be/4HSJCaFmTj4"),
          lesson("hr-m3-l5", "Day 15: HR Technology, HRIS & Future of HR", "HRIS platforms, automation and the future of HR.", "HR Operations & Compliance", 60, "https://youtu.be/V-qwonp3sRw"),
        ],
      },
    ],
  },
  {
    id: "vlsi-embedded",
    slug: "vlsi-embedded",
    title: "VLSI & Embedded Systems",
    description: "Complete Verilog HDL course — digital design, sequential circuits, FSMs, memory design and HDLBits practice.",
    category: "Engineering",
    instructor: "All about VLSI",
    instructorRole: "Verilog HDL & Digital Design",
    skillLevel: "Advanced",
    durationMinutes: 2400,
    modules: [
      {
        id: "vlsi-m1",
        title: "Verilog Basics & Gate Level Modeling",
        summary: "HDL fundamentals, data types, ports and gate-level design.",
        lessons: [
          lesson("vlsi-m1-l1", "Introduction to Verilog: Modules, Number Representations & Comments", "Verilog basics — modules, number formats and comments.", "Verilog Basics & Gate Level Modeling", 30, "https://youtu.be/IP_8QJ5k2I8"),
          lesson("vlsi-m1-l2", "Verilog Data Types Explained", "reg, net, integer, real and time data types.", "Verilog Basics & Gate Level Modeling", 30, "https://youtu.be/R57WWiEqkLQ"),
          lesson("vlsi-m1-l3", "Port Connection Rules in Verilog", "Connect by order vs connect by name explained.", "Verilog Basics & Gate Level Modeling", 20, "https://youtu.be/C219U48xX04"),
          lesson("vlsi-m1-l4", "Introduction to Gate Level Modeling & Vivado", "Gate-level modeling and the Vivado tool interface.", "Verilog Basics & Gate Level Modeling", 30, "https://youtu.be/c-qxVcc-FbI"),
          lesson("vlsi-m1-l5", "Full Adder using Half Adder – Gate Level Modeling", "Building a full adder from half adders in Verilog.", "Verilog Basics & Gate Level Modeling", 30, "https://youtu.be/VbtIJPZhXLo"),
          lesson("vlsi-m1-l6", "BCD and Ripple Carry Adder (RCA) Using GLM", "BCD adder and RCA design with gate-level modeling.", "Verilog Basics & Gate Level Modeling", 40, "https://youtu.be/_dqCK0T3d8E"),
          lesson("vlsi-m1-l7", "2-Bit Comparator using Gate Level Modeling", "Comparator design with Verilog gate-level modeling.", "Verilog Basics & Gate Level Modeling", 30, "https://youtu.be/7r6BRVTjStc"),
        ],
      },
      {
        id: "vlsi-m2",
        title: "Behavioral Modeling & Operators",
        summary: "Behavioral style, operators, event scheduling and HDLBits.",
        lessons: [
          lesson("vlsi-m2-l1", "Introduction to Behavioral Modeling", "Behavioral modeling concepts for Verilog beginners.", "Behavioral Modeling & Operators", 30, "https://youtu.be/dTCiUa-s2YE"),
          lesson("vlsi-m2-l2", "Operators in Verilog Part 2", "Bitwise, relational and equality operators with examples.", "Behavioral Modeling & Operators", 30, "https://youtu.be/5niKP6J4x1M"),
          lesson("vlsi-m2-l3", "Logical Operators, Shift & Concatenation", "Logical, shift and concatenation operators explained.", "Behavioral Modeling & Operators", 30, "https://youtu.be/s7FXSFFniWQ"),
          lesson("vlsi-m2-l4", "Blocking vs Non-Blocking in Verilog", "Inter vs intra assignment delays explained.", "Behavioral Modeling & Operators", 30, "https://youtu.be/VG5xdgxjtOY"),
          lesson("vlsi-m2-l5", "Verilog Event Scheduler & System Tasks", "Event scheduling and system tasks with examples.", "Behavioral Modeling & Operators", 40, "https://youtu.be/eAlZy7yf-Rg"),
          lesson("vlsi-m2-l6", "Verilog Practice on HDLBits", "Step-by-step HDLBits problem solving.", "Behavioral Modeling & Operators", 40, "https://youtu.be/jraM0kEMsug"),
          lesson("vlsi-m2-l7", "Event Scheduler Final Part & $monitor", "Event scheduler part 2 — $monitor and half adder.", "Behavioral Modeling & Operators", 30, "https://youtu.be/gKp9t-K7XyM"),
          lesson("vlsi-m2-l8", "Full Adder & Half Subtractor – Behavioral Modeling", "Arithmetic circuits in behavioral style.", "Behavioral Modeling & Operators", 40, "https://youtu.be/es5uRydhfHM"),
          lesson("vlsi-m2-l9", "BCD Adder & Ripple Carry Adder – Behavioral Modeling", "BCD/RCA design using behavioral modeling.", "Behavioral Modeling & Operators", 40, "https://youtu.be/iqtwooX8aOs"),
          lesson("vlsi-m2-l10", "Loops & Case Statements – MUX Design & Testbench", "Loops, case statements, MUX design and testbench.", "Behavioral Modeling & Operators", 40, "https://youtu.be/g1MkRBDuM1Y"),
        ],
      },
      {
        id: "vlsi-m3",
        title: "Combinational Circuits",
        summary: "MUX, DEMUX, encoders and decoders.",
        lessons: [
          lesson("vlsi-m3-l1", "MUX and DEMUX Design in Verilog", "Multiplexers and demultiplexers using if-else and case.", "Combinational Circuits", 40, "https://youtu.be/HoQk9CSSGQ8"),
          lesson("vlsi-m3-l2", "Encoder, Decoder & Priority Encoder", "Encoder/decoder design with CASEX behavioral modeling.", "Combinational Circuits", 40, "https://youtu.be/WYRdgAT-1_4"),
        ],
      },
      {
        id: "vlsi-m4",
        title: "Sequential Circuits",
        summary: "Latches, shift registers, counters and frequency dividers.",
        lessons: [
          lesson("vlsi-m4-l1", "SR Latch Design in Verilog", "SR latch design step-by-step for beginners.", "Sequential Circuits", 30, "https://youtu.be/EZQq-1W2OFI"),
          lesson("vlsi-m4-l2", "D, JK & T Latch Design", "D, JK and T latch sequential circuits.", "Sequential Circuits", 40, "https://youtu.be/kjtisRDYObI"),
          lesson("vlsi-m4-l3", "SISO & SIPO Design", "Serial-in serial-out and serial-in parallel-out registers.", "Sequential Circuits", 40, "https://youtu.be/rBpprJN516A"),
          lesson("vlsi-m4-l4", "PISO and PIPO Register", "Parallel-in serial-out and parallel-in parallel-out shift registers.", "Sequential Circuits", 40, "https://youtu.be/6Abaq6wvgj4"),
          lesson("vlsi-m4-l5", "Universal Shift Register", "Universal shift register code development and working.", "Sequential Circuits", 40, "https://youtu.be/EbFvuOIsiz4"),
          lesson("vlsi-m4-l6", "MOD-4 Synchronous Up Counter", "Synchronous counter design with blocking vs non-blocking.", "Sequential Circuits", 40, "https://youtu.be/CEFFm50USgA"),
          lesson("vlsi-m4-l7", "Universal Counter", "Mod, even and up-down counters in one module.", "Sequential Circuits", 40, "https://youtu.be/fgGQI_r_J_g"),
          lesson("vlsi-m4-l8", "Frequency Division by Even Numbers", "Clock divider explained with code example.", "Sequential Circuits", 30, "https://youtu.be/ztWEL1bTlbM"),
          lesson("vlsi-m4-l9", "Frequency Division by 3, 5 & MOD-3/5/7 Counter", "Odd-modulus counters and frequency division.", "Sequential Circuits", 40, "https://youtu.be/zGco7Hs6byo"),
          lesson("vlsi-m4-l10", "Frequency Divider by 3 with 50% Duty Cycle", "Duty-cycle-correct clock divider in Verilog.", "Sequential Circuits", 30, "https://youtu.be/lIvffVAoMsk"),
          lesson("vlsi-m4-l11", "Frequency Division by 1.5", "Fractional clock division logic with code.", "Sequential Circuits", 30, "https://youtu.be/ahT-pQ9lmQU"),
        ],
      },
      {
        id: "vlsi-m5",
        title: "Dataflow Modeling & FSM",
        summary: "Dataflow style, finite state machine theory and coding.",
        lessons: [
          lesson("vlsi-m5-l1", "Dataflow Modelling in Verilog", "Dataflow modeling explained for HDL beginners.", "Dataflow Modeling & FSM", 30, "https://youtu.be/FR12MV9gkz4"),
          lesson("vlsi-m5-l2", "Introduction to FSM", "Finite state machine theory — how to design FSMs in Verilog.", "Dataflow Modeling & FSM", 30, "https://youtu.be/Z8d3Y96BDOo"),
          lesson("vlsi-m5-l3", "FSM Coding – Mealy & Moore", "Mealy and Moore FSM design with Verilog examples.", "Dataflow Modeling & FSM", 40, "https://youtu.be/xp_O1pflcZ4"),
        ],
      },
      {
        id: "vlsi-m6",
        title: "Memory & Projects",
        summary: "RAM, FIFO, Hamming code and the elevator controller project.",
        lessons: [
          lesson("vlsi-m6-l1", "8×8 RAM Project Development", "Verilog RAM design explained step-by-step.", "Memory & Projects", 40, "https://youtu.be/SGnQL8q-uwM"),
          lesson("vlsi-m6-l2", "FIFO Design in Verilog", "FIFO handling different read/write speeds.", "Memory & Projects", 40, "https://youtu.be/dU2FMQWa-30"),
          lesson("vlsi-m6-l3", "Decoder Based RAM Development Project", "Decoder-based RAM — Verilog projects series part 2.", "Memory & Projects", 40, "https://youtu.be/xEBPAhz1X-8"),
          lesson("vlsi-m6-l4", "Hamming Code Generator and Detector", "Error detection/correction project in Verilog.", "Memory & Projects", 40, "https://youtu.be/ImZkkZI4A70"),
          lesson("vlsi-m6-l5", "Elevator Controller – Theory & FSM", "Elevator controller design — theory and FSM explanation.", "Memory & Projects", 30, "https://youtu.be/YgVKWwAv9FA"),
          lesson("vlsi-m6-l6", "Elevator Controller – RTL Coding & FSM", "Elevator controller part 2 — RTL coding and implementation.", "Memory & Projects", 40, "https://youtu.be/GgzwLW2je8A"),
        ],
      },
      {
        id: "vlsi-m7",
        title: "HDLBits Practice",
        summary: "Continued HDLBits problem solving.",
        lessons: [
          lesson("vlsi-m7-l1", "Verilog HDLBits Solving Part 2", "More HDLBits problems solved step-by-step.", "HDLBits Practice", 40, "https://youtu.be/lOP1GmWQDso"),
          lesson("vlsi-m7-l2", "Verilog HDLBits Solving – Part 3", "Advanced HDLBits problem solving.", "HDLBits Practice", 40, "https://youtu.be/15pB-H7wyGU"),
        ],
      },
    ],
  },
  {
    // Shared placement-readiness course — accessible to every demo student
    // regardless of which course account they signed in with.
    id: "placement-training",
    slug: "placement-training",
    title: "Placement Training",
    description:
      "A common placement-readiness program for all students — resume building, aptitude practice, group discussion skills and interview preparation. No separate enrollment required.",
    category: "Placements & Career",
    instructor: "AVGOVA Careers Team",
    instructorRole: "Placement Cell",
    skillLevel: "Beginner",
    durationMinutes: 0,
    modules: [
      {
        id: "pt-m1",
        title: "Resume Preparation",
        summary: "Build a recruiter-ready resume and LinkedIn profile.",
        lessons: [
          lesson("pt-m1-l1", "5 Resume Formats ATS Always Rejects — Free Template for Freshers (2026)", "Learn which resume formats Applicant Tracking Systems reject and get a free freshers template that parses correctly.", "Resume Preparation", 12, "https://www.youtube.com/watch?v=18qMKn_RtMw"),
          lesson("pt-m1-l2", "Best Resume Format for Freshers in 2026 | Perfect Resume Tips", "Step-by-step resume formatting tips for freshers — structure, keywords and common mistakes to avoid.", "Resume Preparation", 10, "https://www.youtube.com/watch?v=H8BIFwfcBxs"),
        ],
      },
      {
        id: "pt-m2",
        title: "Aptitude",
        summary: "Quantitative, logical and verbal reasoning practice.",
        lessons: [
          lesson("pt-m2-l2", "Extended Lockdown Training Day 30 - Probability", "Probability concepts and practice questions for placement aptitude tests.", "Aptitude", 45, "https://youtu.be/Ve2rH66dwV4"),
          lesson("pt-m2-l3", "Extended Lockdown Training Day 10 - Directions & Blood Relations", "Directions sense and blood-relation reasoning — frequent GD/interview aptitude topics.", "Aptitude", 40, "https://youtu.be/QE3H7WCaOpY"),
        ],
      },
      {
        id: "pt-m3",
        title: "Group Discussion",
        summary: "Communication, leadership and GD strategies.",
        lessons: [
          lesson("pt-m3-l1", "How to Crack Group Discussion (Hindi)", "Practical GD strategies — how to enter, contribute, handle interruptions and leave a strong impression.", "Group Discussion", 15, "https://www.youtube.com/watch?v=04QYCsaOdLM"),
        ],
      },
      {
        id: "pt-m4",
        title: "Interview Preparation",
        summary: "Technical, HR and behavioral interview readiness.",
        lessons: [
          lesson("pt-m4-l1", "Interview Question: Tell Me Something About Yourself?", "How to answer the most common interview opener with a structured, confident response.", "Interview Preparation", 5, "https://www.youtube.com/watch?v=r_w9gRRbC6s"),
          lesson("pt-m4-l2", "08 Common Interview Questions and Answers", "Eight frequently asked interview questions with model answers to prepare for HR rounds.", "Interview Preparation", 8, "https://www.youtube.com/watch?v=1mHjMNZZvFo"),
        ],
      },
    ],
  },
];

export const PLACEMENT_TRAINING_COURSE_ID = "placement-training";

export function getDemoCourse(idOrSlug: string): DemoCourse | undefined {
  return DEMO_COURSES.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
}

export function getAllDemoLessons(course: DemoCourse): DemoLesson[] {
  return course.modules.flatMap((m) => m.lessons);
}
