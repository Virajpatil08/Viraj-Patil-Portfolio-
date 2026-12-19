"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { gatitaaProjects, type GatitaaProject } from "@/data/gatitaa-projects";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { withBasePath } from "@/lib/asset-path";

const ProjectLogo = ({ project }: { project: GatitaaProject }) => {
  if (!project.logoPath) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary text-sm font-bold">
        {project.company.split(" ").map((word) => word[0]).join("").slice(0, 3)}
      </div>
    );
  }

  return (
    <div className="flex h-12 min-w-12 items-center rounded-xl border border-border/70 bg-white px-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBasePath(project.logoPath)} alt="" className="max-h-9 w-auto max-w-20 object-contain" />
    </div>
  );
};

export default function ClientProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(gatitaaProjects.map((project) => project.category)))],
    [],
  );
  const filtered = category === "All"
    ? gatitaaProjects
    : gatitaaProjects.filter((project) => project.category === category);
  const visible = showAll ? filtered : filtered.filter((project) => project.featured).slice(0, 6);

  return (
    <SectionWrapper id="client-projects" className="mx-auto max-w-7xl px-4 py-20">
      <div className="mb-6 flex items-center justify-center gap-3 rounded-2xl border border-border/60 bg-card/50 px-5 py-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBasePath("/assets/companies/gatitaa.webp")} alt="Gatitaa Technology" className="h-12 w-auto object-contain" />
        <div className="text-sm">
          <p className="font-semibold">Gatitaa Technology</p>
          <p className="text-muted-foreground">October 2023 - June 2024</p>
        </div>
      </div>
      <SectionHeader
        id="client-projects"
        title="Client Website Projects"
        desc="Commercial websites contributed to at Gatitaa Technology from October 2023 to June 2024."
      />
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={category === item ? "default" : "outline"}
            onClick={() => {
              setCategory(item);
              setShowAll(true);
            }}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
          >
            <Card className="group h-full overflow-hidden border-border/70 bg-card/70 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                {project.previewPath ? (
                  <Image
                    src={withBasePath(project.previewPath)}
                    alt={`${project.name} current website preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/15 to-violet-500/10">
                    <ProjectLogo project={project} />
                  </div>
                )}
                <div className="absolute right-3 top-3">
                  <Badge variant={project.websiteStatus === "Live" ? "secondary" : "outline"}>
                    {project.websiteStatus}
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <ProjectLogo project={project} />
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">{project.name}</h3>
                    <p className="text-xs text-muted-foreground">{project.category}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <p className="text-xs text-muted-foreground">{project.contribution}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <Badge key={technology} variant="outline" className="text-[11px]">{technology}</Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <Badge variant="outline" className="text-[10px]">Gatitaa Technology</Badge>
                  <Link
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} website`}
                    className="inline-flex"
                  >
                    <Button size="sm" variant="outline">
                      Visit <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.article>
        ))}
      </div>
      {!showAll && (
        <div className="mt-8 text-center">
          <Button variant="outline" onClick={() => setShowAll(true)}>View All Client Projects</Button>
        </div>
      )}
    </SectionWrapper>
  );
}
