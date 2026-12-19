"use client";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EducationSection() {
  return (
    <SectionWrapper id="education" className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeader id="education" title="Education" desc="Academic foundation" />
      <Card className="mx-auto max-w-3xl border-border/70 bg-card/70">
        <CardHeader>
          <CardTitle className="text-2xl">Bachelor of Technology - Computer Science and Engineering</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-muted-foreground">
          <p className="font-medium text-foreground">SVERI&apos;s College of Engineering, Pandharpur</p>
          <p>2019 - 2023</p>
          <p>Overall percentage: 81.17%</p>
        </CardContent>
      </Card>
      <div className="mx-auto mt-5 grid max-w-3xl gap-4 md:grid-cols-2">
        <Card className="border-border/70 bg-card/70">
          <CardHeader>
            <CardTitle className="text-lg">Higher Secondary Certificate - Science</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Sangmeshwar College, Solapur</p>
            <p>12th · 72%</p>
          </CardContent>
        </Card>
        <Card className="border-border/70 bg-card/70">
          <CardHeader>
            <CardTitle className="text-lg">Secondary School Certificate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">B.F. Damani High School, Solapur</p>
            <p>10th · 88.00%</p>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
}
