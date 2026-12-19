import { ReactNode } from "react";

export type Skill = { title: string; bg: string; fg: string; icon: ReactNode };
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

const textSkill = (title: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold">{title}</span>,
});

const projects: Project[] = [
  {
    id: "omnibound",
    category: "AI & SaaS",
    title: "Omnibound AI Platform",
    src: "/assets/companies/omnibound.png",
    screenshots: [],
    skills: {
      frontend: [textSkill("React"), textSkill("Next.js"), textSkill("TypeScript"), textSkill("Tailwind CSS"), textSkill("Tiptap")],
      backend: [textSkill("REST APIs"), textSkill("Redux Toolkit")],
    },
    content: (
      <div className="space-y-4 text-muted-foreground">
        <p><strong className="text-foreground">Professional team project.</strong> Contributed to an AI-powered SaaS platform across content generation and editing workflows.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>AI agent interfaces and human-in-the-loop experiences</li>
          <li>Social Media, FAQ, Reviews and Brand Voice module interfaces</li>
          <li>Tiptap rich-text editing, formatting and image workflows</li>
          <li>Reusable responsive components and REST API integrations</li>
        </ul>
      </div>
    ),
    live: "https://www.omnibound.ai/",
  },
  {
    id: "1xl-dashboard",
    category: "Analytics",
    title: "Admin Analytics Dashboard",
    src: "/assets/companies/1xl.svg",
    screenshots: [],
    skills: {
      frontend: [textSkill("React"), textSkill("Redux Toolkit"), textSkill("RTK Query"), textSkill("Chart.js")],
      backend: [textSkill("REST APIs"), textSkill("Recharts")],
    },
    content: (
      <div className="space-y-4 text-muted-foreground">
        <p>Developed responsive administrative dashboard components for 1XL Universe LLC.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Analytics, reporting and active-status visualisations</li>
          <li>Device distribution and geographic targeting interfaces</li>
          <li>Filtering, export workflows and authentication experiences</li>
        </ul>
        <p className="text-xs">Confidential employer screenshots are not published.</p>
      </div>
    ),
    live: "https://1xl.com/",
  },
  {
    id: "mernecommerce",
    category: "Full Stack",
    title: "MERN E-commerce",
    src: "/assets/projects/ecommerce.svg",
    screenshots: [],
    skills: {
      frontend: [textSkill("React"), textSkill("Vite"), textSkill("Tailwind CSS")],
      backend: [textSkill("Node.js"), textSkill("Express"), textSkill("REST APIs")],
    },
    content: (
      <div className="space-y-3 text-muted-foreground">
        <p>Product listing and order application with cart context and validated checkout forms.</p>
        <p>Verified technologies: React, Vite, Tailwind CSS, Node.js, Express.js, Formik, Yup and REST APIs.</p>
      </div>
    ),
    live: "#",
  },
  {
    id: "mern-social",
    category: "Full Stack",
    title: "MERN Social Media",
    src: "/assets/projects/social-media.svg",
    screenshots: [],
    skills: {
      frontend: [textSkill("JavaScript"), textSkill("EJS")],
      backend: [textSkill("Node.js"), textSkill("Express"), textSkill("MongoDB"), textSkill("JWT")],
    },
    content: (
      <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
        <li>JWT-based authentication</li>
        <li>Post creation and editing</li>
        <li>Likes and basic user interactions</li>
      </ul>
    ),
    live: "#",
  },
];

export default projects;
