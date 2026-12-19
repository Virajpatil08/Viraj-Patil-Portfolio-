"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const groups = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "Redux", "Redux Toolkit", "React Router", "Tailwind CSS", "Bootstrap 5", "Material UI"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "ASP.NET Core (basics)", "Clerk authentication"],
  },
  {
    title: "AI & Product",
    items: ["AI search and citation tracking UI", "Content workflow and scoring dashboards", "AI agent and workflow UI integration", "Streaming API integration", "Tiptap rich-text customization"],
  },
  {
    title: "AI-Assisted Development",
    items: ["Cursor", "Antigravity IDE", "GitHub Copilot"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "SQL", "Firebase"],
  },
  {
    title: "Debugging & Delivery",
    items: ["Production debugging", "Sentry monitoring", "UX and UI bug resolution", "Git-based release workflows", "Code reviews", "Cross-functional collaboration", "Figma-to-code delivery"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Bitbucket", "Jira", "Postman", "Sentry", "Semgrep", "VS Code"],
  },
];

export default function TechStackSection() {
  return (
    <SectionWrapper id="tech-stack" className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeader id="tech-stack" title="Technology Stack" desc="Languages, frameworks, tools and delivery practices" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <Card key={group.title} className="border-border/70 bg-card/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{group.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} variant="outline" className="justify-start text-left text-xs font-normal">
                  {item}
                </Badge>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
