"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { withBasePath } from "@/lib/asset-path";

type Certification = {
  id: number;
  title: string;
  issuer: string;
  provider?: string;
  issueDate: string;
  category: string;
  credentialType: string;
  credentialUrl: string;
  featured: boolean;
};

const certifications: Certification[] = [
  { id: 1, title: "Full Stack React Development Certification Course", issuer: "TechnoGeeks", issueDate: "August 2024", category: "Full Stack Development", credentialType: "Course Completion", credentialUrl: "https://drive.google.com/file/d/1Q7LEJOjzkWtnlOooxQCzvtdXBPxPFMvM/view?usp=sharing", featured: true },
  { id: 2, title: "Architecting with Google Compute Engine Specialization", issuer: "Coursera", provider: "Google Cloud", issueDate: "Not provided", category: "Cloud Architecture", credentialType: "Specialization", credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/CKHG3L4JRVSV", featured: true },
  { id: 3, title: "Google Cloud Digital Leader Track", issuer: "Google", issueDate: "April 2023", category: "Cloud Computing", credentialType: "Learning Track", credentialUrl: "https://drive.google.com/file/d/1nkcaoYgFYkFbQQx2k_W9ra007eU2jVVJ/view?usp=sharing", featured: true },
  { id: 4, title: "Google Cloud Qwiklabs Badges", issuer: "Google", issueDate: "April 2021", category: "Cloud Computing", credentialType: "Skill Badges", credentialUrl: "https://www.skills.google/public_profiles/fd2c5b22-d64c-439c-ab8d-b6d9a6874334/badges/714167", featured: true },
  { id: 5, title: "Amazon AWS Cloud Day", issuer: "Amazon Web Services", issueDate: "May 2021", category: "AWS / Cloud Computing", credentialType: "Event Participation", credentialUrl: "https://drive.google.com/drive/folders/1iIQwsluI6AqkRm7Hj9AahHOxkIyaXo16?usp=drive_link", featured: false },
  { id: 6, title: "Google Cloud Platform Fundamentals: Core Infrastructure", issuer: "Coursera", provider: "Google Cloud", issueDate: "December 2021", category: "Cloud Infrastructure", credentialType: "Course Completion", credentialUrl: "https://www.coursera.org/account/accomplishments/certificate/LHY67UPW9M5K", featured: false },
  { id: 7, title: "Essential Google Cloud Infrastructure: Core Services", issuer: "Coursera", provider: "Google Cloud", issueDate: "January 2022", category: "Cloud Infrastructure", credentialType: "Course Completion", credentialUrl: "https://www.coursera.org/account/accomplishments/verify/75PLFQA78BKW", featured: false },
  { id: 8, title: "Essential Google Cloud Infrastructure: Foundation", issuer: "Coursera", provider: "Google Cloud", issueDate: "February 2022", category: "Cloud Infrastructure", credentialType: "Course Completion", credentialUrl: "https://www.coursera.org/account/accomplishments/verify/G998ZPBAWAG7", featured: false },
  { id: 9, title: "Elastic Google Cloud Infrastructure: Scaling and Automation", issuer: "Coursera", provider: "Google Cloud", issueDate: "February 2022", category: "Cloud Infrastructure / Automation", credentialType: "Course Completion", credentialUrl: "https://www.coursera.org/account/accomplishments/verify/MRVHFEYYQG5P", featured: false },
  { id: 10, title: "Google Cloud Architecture: Design Principles", issuer: "Coursera", provider: "Google Cloud", issueDate: "March 2022", category: "Cloud Architecture", credentialType: "Course Completion", credentialUrl: "https://www.coursera.org/account/accomplishments/verify/A8AQNKB6QDE8", featured: false },
];

export default function CertificationsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certifications : certifications.filter((item) => item.featured);

  return (
    <SectionWrapper id="certifications" className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeader id="certifications" title="Certifications" desc="Selected credentials and cloud learning" />
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((credential) => (
          <Card key={credential.id} className="group border-border/70 bg-card/70 transition-transform hover:-translate-y-1">
            <CardHeader className="pb-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {credential.provider === "Google Cloud" && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={withBasePath("/assets/certifications/google-cloud.svg")}
                      alt="Google Cloud"
                      className="h-7 w-auto"
                    />
                  )}
                  <Badge variant="outline">{credential.issuer}</Badge>
                </div>
                <Badge variant="secondary">{credential.credentialType}</Badge>
              </div>
              <CardTitle className="text-lg">{credential.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>{credential.provider ? `${credential.provider} · ` : ""}{credential.category}</p>
              <p>Issued {credential.issueDate} · Does not expire</p>
              <Link href={credential.credentialUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  View Credential <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Button variant="outline" onClick={() => setShowAll((value) => !value)}>
          {showAll ? "Show Featured Credentials" : "Show All Credentials"}
        </Button>
      </div>
    </SectionWrapper>
  );
}
