export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  REDUX = "redux",
  RTK = "rtk",
  TAILWIND = "tailwind",
  BOOTSTRAP = "bootstrap",
  HTML = "html",
  CSS = "css",
  NODEJS = "nodejs",
  EXPRESS = "express",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  BITBUCKET = "bitbucket",
  JIRA = "jira",
  POSTMAN = "postman",
  SENTRY = "sentry",
  CHARTJS = "chartjs",
  SEMGREP = "semgrep",
  VITE = "vite",
  GCP = "gcp",
  AWS = "aws",
  COPILOT = "copilot",
  CURSOR = "cursor",
  ANTIGRAVITY = "antigravity",
  TIPTAP = "tiptap",
  DRAFTJS = "draftjs",
  RECHARTS = "recharts",
  MUI = "mui",
  REACTROUTER = "reactrouter",
  JWT = "jwt",
  FIREBASE = "firebase",
  POSTGRES = "postgres",
  MYSQL = "mysql",
  REST = "rest",
  VSCODE = "vscode",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
  category?: string;
};

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: { id: 1, name: "js", label: "JavaScript", shortDescription: "Interactive, reliable web experiences.", color: "#f0db4f", icon: devicon("javascript"), keyboardIcon: "/assets/keyboard/logos/js.svg", keyboardColor: "#ff9408" },
  [SkillNames.TS]: { id: 2, name: "ts", label: "TypeScript", shortDescription: "Type-safe frontend architecture.", color: "#3178c6", icon: devicon("typescript"), keyboardIcon: "/assets/keyboard/logos/ts.svg", keyboardColor: "#008fd5" },
  [SkillNames.REACT]: { id: 3, name: "react", label: "React", shortDescription: "Component-driven application interfaces.", color: "#61dafb", icon: devicon("react"), keyboardIcon: "/assets/keyboard/logos/react.svg", keyboardColor: "#00cce8" },
  [SkillNames.NEXTJS]: { id: 4, name: "nextjs", label: "Next.js", shortDescription: "Production-ready React applications.", color: "#ffffff", icon: devicon("nextjs"), keyboardIcon: "/assets/keyboard/logos/nextjs.svg", keyboardColor: "#333537" },
  [SkillNames.REDUX]: { id: 5, name: "redux", label: "Redux Toolkit", shortDescription: "Predictable complex application state.", color: "#764abc", icon: "/assets/keyboard/logos/redux.svg", keyboardIcon: "/assets/keyboard/logos/redux.svg", keyboardColor: "#764abc" },
  [SkillNames.RTK]: { id: 6, name: "rtk", label: "RTK Query", shortDescription: "Typed API data fetching and caching.", color: "#764abc", icon: "/assets/keyboard/logos/rtk.svg", keyboardIcon: "/assets/keyboard/logos/rtk.svg", keyboardColor: "#764abc" },
  [SkillNames.TAILWIND]: { id: 7, name: "tailwind", label: "Tailwind CSS", shortDescription: "Responsive, maintainable design systems.", color: "#38bdf8", icon: devicon("tailwindcss"), keyboardIcon: "/assets/keyboard/logos/tailwind.svg", keyboardColor: "#00bfd8" },
  [SkillNames.BOOTSTRAP]: { id: 29, name: "bootstrap", label: "Bootstrap 5", shortDescription: "Responsive component-based interfaces.", color: "#7952b3", icon: devicon("bootstrap"), keyboardIcon: "/assets/keyboard/logos/bootstrap.svg", keyboardColor: "#7952b3" },
  [SkillNames.HTML]: { id: 8, name: "html", label: "HTML5", shortDescription: "Semantic, accessible document structure.", color: "#e34f26", icon: "/assets/keyboard/logos/html.svg", keyboardIcon: "/assets/keyboard/logos/html.svg", keyboardColor: "#e34f26" },
  [SkillNames.CSS]: { id: 9, name: "css", label: "CSS3", shortDescription: "Responsive layouts and polished interactions.", color: "#1572b6", icon: "/assets/keyboard/logos/css.svg", keyboardIcon: "/assets/keyboard/logos/css.svg", keyboardColor: "#1572b6" },
  [SkillNames.NODEJS]: { id: 10, name: "nodejs", label: "Node.js", shortDescription: "JavaScript services and application APIs.", color: "#68a063", icon: devicon("nodejs"), keyboardIcon: "/assets/keyboard/logos/nodejs.svg", keyboardColor: "#00952c" },
  [SkillNames.EXPRESS]: { id: 11, name: "express", label: "Express.js", shortDescription: "REST API services and middleware.", color: "#ffffff", icon: "https://cdn.simpleicons.org/express/9CA3AF", keyboardIcon: "/assets/keyboard/logos/express.svg", keyboardColor: "#343638" },
  [SkillNames.MONGODB]: { id: 12, name: "mongodb", label: "MongoDB", shortDescription: "Flexible application data models.", color: "#47a248", icon: devicon("mongodb"), keyboardIcon: "/assets/keyboard/logos/mongodb.svg", keyboardColor: "#00c51b" },
  [SkillNames.GIT]: { id: 14, name: "git", label: "Git", shortDescription: "Version control and collaborative delivery.", color: "#f05032", icon: devicon("git"), keyboardIcon: "/assets/keyboard/logos/git.svg", keyboardColor: "#ff4622" },
  [SkillNames.GITHUB]: { id: 15, name: "github", label: "GitHub", shortDescription: "Source hosting and engineering workflows.", color: "#ffffff", icon: "/assets/keyboard/logos/github.svg", keyboardIcon: "/assets/keyboard/logos/github.svg", keyboardColor: "#24292f" },
  [SkillNames.BITBUCKET]: { id: 16, name: "bitbucket", label: "Bitbucket", shortDescription: "Git collaboration and code reviews.", color: "#2684ff", icon: "/assets/keyboard/logos/bitbucket.svg", keyboardIcon: "/assets/keyboard/logos/bitbucket.svg", keyboardColor: "#2684ff" },
  [SkillNames.JIRA]: { id: 17, name: "jira", label: "Jira", shortDescription: "Product planning and issue delivery.", color: "#2684ff", icon: "/assets/keyboard/logos/jira.svg", keyboardIcon: "/assets/keyboard/logos/jira.svg", keyboardColor: "#2684ff" },
  [SkillNames.POSTMAN]: { id: 18, name: "postman", label: "Postman", shortDescription: "API design, testing and debugging.", color: "#ff6c37", icon: "/assets/keyboard/logos/postman.svg", keyboardIcon: "/assets/keyboard/logos/postman.svg", keyboardColor: "#ff6c37" },
  [SkillNames.SENTRY]: { id: 19, name: "sentry", label: "Sentry", shortDescription: "Frontend error monitoring and reliability.", color: "#362d59", icon: "/assets/keyboard/logos/sentry.svg", keyboardIcon: "/assets/keyboard/logos/sentry.svg", keyboardColor: "#362d59" },
  [SkillNames.CHARTJS]: { id: 20, name: "chartjs", label: "Chart.js", shortDescription: "Interactive analytics visualisations.", color: "#ff6384", icon: "/assets/keyboard/logos/chartjs.svg", keyboardIcon: "/assets/keyboard/logos/chartjs.svg", keyboardColor: "#ff6384" },
  [SkillNames.SEMGREP]: { id: 23, name: "semgrep", label: "Semgrep", shortDescription: "Code security scanning.", color: "#1a1a1a", icon: "/assets/keyboard/logos/semgrep.svg", keyboardIcon: "/assets/keyboard/logos/semgrep.svg", keyboardColor: "#313131" },
  [SkillNames.VITE]: { id: 24, name: "vite", label: "Vite", shortDescription: "Fast frontend development tooling.", color: "#646cff", icon: "/assets/keyboard/logos/vite.svg", keyboardIcon: "/assets/keyboard/logos/vite.svg", keyboardColor: "#646cff" },
  [SkillNames.GCP]: { id: 25, name: "gcp", label: "Google Cloud", shortDescription: "Cloud fundamentals and infrastructure.", color: "#4285f4", icon: devicon("googlecloud"), keyboardIcon: "/assets/keyboard/logos/gcp.svg", keyboardColor: "#008fd5" },
  [SkillNames.AWS]: { id: 26, name: "aws", label: "AWS", shortDescription: "Cloud fundamentals and services.", color: "#ff9900", icon: devicon("amazonwebservices"), keyboardIcon: "/assets/keyboard/logos/aws.svg", keyboardColor: "#ff9208" },
  [SkillNames.COPILOT]: { id: 27, name: "copilot", label: "GitHub Copilot", shortDescription: "AI-assisted software development.", color: "#6e40c9", icon: "/assets/keyboard/logos/copilot.svg", keyboardIcon: "/assets/keyboard/logos/copilot.svg", keyboardColor: "#6e40c9" },
  [SkillNames.CURSOR]: { id: 28, name: "cursor", label: "Cursor", shortDescription: "AI-assisted coding workflows.", color: "#ffffff", icon: "/assets/keyboard/logos/cursor.svg", keyboardIcon: "/assets/keyboard/logos/cursor.svg", keyboardColor: "#333537" },
  [SkillNames.ANTIGRAVITY]: { id: 30, name: "antigravity", label: "Antigravity IDE", shortDescription: "AI-assisted development workflows.", color: "#7c3aed", icon: "/assets/keyboard/logos/antigravity.svg", keyboardIcon: "/assets/keyboard/logos/antigravity.svg", keyboardColor: "#7c3aed" },
  [SkillNames.TIPTAP]: { id: 31, name: "tiptap", label: "Tiptap", shortDescription: "Rich-text editing and content workflows.", color: "#6d5dfc", icon: "/assets/keyboard/logos/tiptap.svg", keyboardIcon: "/assets/keyboard/logos/tiptap.svg", keyboardColor: "#6d5dfc" },
  [SkillNames.DRAFTJS]: { id: 32, name: "draftjs", label: "Draft.js", shortDescription: "Document editing state and workflows.", color: "#0a73b7", icon: "/assets/keyboard/logos/draftjs.svg", keyboardIcon: "/assets/keyboard/logos/draftjs.svg", keyboardColor: "#0a73b7" },
  [SkillNames.RECHARTS]: { id: 33, name: "recharts", label: "Recharts", shortDescription: "React data visualisation components.", color: "#8884d8", icon: "/assets/keyboard/logos/recharts.svg", keyboardIcon: "/assets/keyboard/logos/recharts.svg", keyboardColor: "#8884d8" },
  [SkillNames.MUI]: { id: 34, name: "mui", label: "Material UI", shortDescription: "Accessible React component systems.", color: "#007fff", icon: "/assets/keyboard/logos/mui.svg", keyboardIcon: "/assets/keyboard/logos/mui.svg", keyboardColor: "#007fff" },
  [SkillNames.REACTROUTER]: { id: 35, name: "reactrouter", label: "React Router", shortDescription: "Client-side application navigation.", color: "#ca4245", icon: "/assets/keyboard/logos/reactrouter.svg", keyboardIcon: "/assets/keyboard/logos/reactrouter.svg", keyboardColor: "#ca4245" },
  [SkillNames.JWT]: { id: 36, name: "jwt", label: "JWT", shortDescription: "Secure application authentication tokens.", color: "#d63aff", icon: "/assets/keyboard/logos/jwt.svg", keyboardIcon: "/assets/keyboard/logos/jwt.svg", keyboardColor: "#d63aff" },
  [SkillNames.FIREBASE]: { id: 37, name: "firebase", label: "Firebase", shortDescription: "Realtime app and cloud services.", color: "#ffca28", icon: "/assets/keyboard/logos/firebase.svg", keyboardIcon: "/assets/keyboard/logos/firebase.svg", keyboardColor: "#ffca28" },
  [SkillNames.POSTGRES]: { id: 38, name: "postgres", label: "PostgreSQL", shortDescription: "Relational application databases.", color: "#336791", icon: "/assets/keyboard/logos/postgres.svg", keyboardIcon: "/assets/keyboard/logos/postgres.svg", keyboardColor: "#336791" },
  [SkillNames.MYSQL]: { id: 39, name: "mysql", label: "MySQL", shortDescription: "Relational database systems.", color: "#4479a1", icon: "/assets/keyboard/logos/mysql.svg", keyboardIcon: "/assets/keyboard/logos/mysql.svg", keyboardColor: "#4479a1" },
  [SkillNames.REST]: { id: 40, name: "rest", label: "REST APIs", shortDescription: "HTTP-based application integration.", color: "#009688", icon: "/assets/keyboard/logos/rest.svg", keyboardIcon: "/assets/keyboard/logos/rest.svg", keyboardColor: "#009688" },
  [SkillNames.VSCODE]: { id: 41, name: "vscode", label: "VS Code", shortDescription: "Primary code editing and debugging environment.", color: "#007acc", icon: "/assets/keyboard/logos/vscode.svg", keyboardIcon: "/assets/keyboard/logos/vscode.svg", keyboardColor: "#007acc" },
};

export const KEYBOARD_SKILLS: Skill[] = [
  SKILLS[SkillNames.JS],
  SKILLS[SkillNames.TS],
  SKILLS[SkillNames.REACT],
  SKILLS[SkillNames.NEXTJS],
  SKILLS[SkillNames.REDUX],
  SKILLS[SkillNames.TAILWIND],
  SKILLS[SkillNames.HTML],
  SKILLS[SkillNames.CSS],
  SKILLS[SkillNames.NODEJS],
  SKILLS[SkillNames.EXPRESS],
  SKILLS[SkillNames.MONGODB],
  SKILLS[SkillNames.GIT],
  SKILLS[SkillNames.GITHUB],
  SKILLS[SkillNames.BITBUCKET],
  SKILLS[SkillNames.POSTMAN],
  SKILLS[SkillNames.SENTRY],
  SKILLS[SkillNames.JIRA],
  SKILLS[SkillNames.VITE],
  SKILLS[SkillNames.COPILOT],
  SKILLS[SkillNames.CURSOR],
  SKILLS[SkillNames.ANTIGRAVITY],
  SKILLS[SkillNames.GCP],
  SKILLS[SkillNames.AWS],
  SKILLS[SkillNames.TIPTAP],
];

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Apr 2025", end: "Present" }],
    title: "Frontend Software Engineer",
    company: "Omnibound · Remote",
    description: [
      "Develop and maintain frontend features for AI-powered SaaS applications using React, Next.js and TypeScript.",
      "Build AI agent interfaces, human-in-the-loop workflows and reusable application components.",
      "Contribute to content generation, Tiptap editing, image workflows and complex application state.",
      "Integrate REST APIs and collaborate across engineering, product, design and QA.",
    ],
    skills: [SkillNames.REACT, SkillNames.NEXTJS, SkillNames.TS, SkillNames.REDUX, SkillNames.TAILWIND, SkillNames.SENTRY, SkillNames.SEMGREP],
  },
  {
    id: 2,
    periods: [{ start: "Jul 2024", end: "Jan 2025" }],
    title: "Frontend Developer",
    company: "1XL Universe LLC",
    description: [
      "Developed responsive administrative dashboards with React.js and Tailwind CSS.",
      "Implemented Redux Toolkit and RTK Query for state management and REST API integration.",
      "Built analytics, reporting, device management and geographic targeting interfaces.",
    ],
    skills: [SkillNames.REACT, SkillNames.REDUX, SkillNames.RTK, SkillNames.TAILWIND, SkillNames.CHARTJS, SkillNames.GIT],
  },
  {
    id: 3,
    periods: [{ start: "Oct 2023", end: "Jun 2024" }],
    title: "Web Developer",
    company: "Gatitaa Technology",
    description: [
      "Developed and maintained 12+ responsive client websites across healthcare, manufacturing and agriculture.",
      "Implemented cross-browser compatibility, mobile layouts, navigation and website optimisation.",
      "Converted business requirements into production-friendly responsive interfaces.",
    ],
    skills: [SkillNames.HTML, SkillNames.CSS, SkillNames.JS, SkillNames.TAILWIND, SkillNames.GIT],
  },
];

export const themeDisclaimers = {
  light: ["Light mode activated. Sunglasses are recommended.", "A brighter view of the work."],
  dark: ["Dark mode activated for comfortable late-night browsing.", "Welcome back to the dark side."],
};
