"use client";

import { useEffect, type CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS } from "@/data/constants";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";
import { useSceneStatus } from "@/lib/scene-health";
import { SkillNames } from "@/data/constants";
import { withBasePath } from "@/lib/asset-path";

/**
 * Skills are visible HTML until the keyboard scene is ready, and remain
 * available to assistive technology while the 3D keyboard is displayed.
 * Reduced motion, unavailable WebGL and scene failures keep the grid visible.
 */
const SkillsSection = () => {
  const { disable3D, ready } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showGrid = !ready || disable3D || sceneStatus !== "ready";

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showGrid]);

  return (
    <SectionWrapper
      id="skills"
      className={showGrid
        ? "flex w-full min-h-screen flex-col justify-center py-24"
        : "w-full h-screen md:h-[150dvh] pointer-events-none"}
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc={showGrid ? "Tools I build with" : "(hint: press a key)"}
        className={showGrid ? "static mb-14" : undefined}
      />
      {showGrid ? (
        <div className="mx-auto w-full max-w-6xl space-y-8 px-4">
          {[
            {
              title: "Programming Languages and Web Fundamentals",
              skills: [SkillNames.JS, SkillNames.TS, SkillNames.HTML, SkillNames.CSS],
            },
            {
              title: "Frontend Development",
              skills: [SkillNames.REACT, SkillNames.NEXTJS, SkillNames.REDUX, SkillNames.RTK, SkillNames.TAILWIND, SkillNames.BOOTSTRAP, SkillNames.MUI, SkillNames.REACTROUTER],
            },
            {
              title: "Backend and Databases",
              skills: [SkillNames.NODEJS, SkillNames.EXPRESS, SkillNames.MONGODB, SkillNames.REST, SkillNames.JWT, SkillNames.POSTGRES, SkillNames.MYSQL, SkillNames.FIREBASE],
            },
            {
              title: "Rich Text Editors and Data Visualisation",
              skills: [SkillNames.TIPTAP, SkillNames.DRAFTJS, SkillNames.CHARTJS, SkillNames.RECHARTS],
            },
            {
              title: "Developer Tools",
              skills: [SkillNames.GIT, SkillNames.GITHUB, SkillNames.BITBUCKET, SkillNames.JIRA, SkillNames.POSTMAN, SkillNames.SENTRY, SkillNames.SEMGREP, SkillNames.VSCODE, SkillNames.VITE],
            },
            {
              title: "AI-Assisted Development",
              skills: [SkillNames.COPILOT, SkillNames.CURSOR, SkillNames.ANTIGRAVITY],
            },
            {
              title: "Cloud Fundamentals",
              skills: [SkillNames.GCP, SkillNames.AWS],
            },
          ].map((group) => (
            <section key={group.title} aria-labelledby={`skill-${group.title.replace(/\W+/g, "-").toLowerCase()}`}>
              <h3
                id={`skill-${group.title.replace(/\W+/g, "-").toLowerCase()}`}
                className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"
              >
                {group.title}
              </h3>
              <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10">
                {group.skills.map((name) => {
                  const skill = SKILLS[name];
                  return (
                    <li
                      key={skill.name}
                      title={skill.label}
                      style={{ "--skill": skill.color } as CSSProperties}
                      className={cn(
                        "group flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3",
                        "border border-border/60 bg-secondary/20 backdrop-blur-sm",
                        "transition-[transform,border-color,background-color,box-shadow] duration-300",
                        "hover:-translate-y-1 hover:border-[var(--skill)]",
                        "hover:shadow-[0_10px_40px_-12px_var(--skill)]",
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={withBasePath(skill.icon)}
                        alt={skill.label}
                        width={40}
                        height={40}
                        loading="lazy"
                        className="size-8 object-contain transition-transform duration-300 group-hover:scale-110 md:size-10"
                      />
                      <span className="text-center text-[11px] font-medium leading-tight text-foreground/80">
                        {skill.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <ul className="sr-only">
          {Object.values(SKILLS).map((skill) => <li key={skill.name}>{skill.label}</li>)}
        </ul>
      )}
    </SectionWrapper>
  );
};

export default SkillsSection;
