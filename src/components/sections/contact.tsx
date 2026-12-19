"use client";

import Link from "next/link";
import { Mail, Download, Github, Linkedin, Copy, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

export default function ContactSection() {
  const copyEmail = async () => {
    await navigator.clipboard?.writeText(config.email);
  };

  return (
    <SectionWrapper id="contact" className="mx-auto max-w-7xl px-4 py-28">
      <SectionHeader id="contact" className="relative mb-14" title={<>LET&apos;S WORK <br />TOGETHER</>} />
      <Card className="mx-auto max-w-3xl rounded-2xl border-border/70 bg-white/70 p-2 shadow-xl backdrop-blur-sm dark:bg-black/70">
        <CardHeader>
          <CardTitle className="text-3xl leading-tight">Let&apos;s build something meaningful together.</CardTitle>
          <CardDescription className="pt-2">Pune, Maharashtra, India · Open to React, Next.js, TypeScript and AI-powered SaaS opportunities.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link href={`mailto:${config.email}`}><Button><Mail className="mr-2 h-4 w-4" />Email Viraj</Button></Link>
          <Link href={`tel:+91${config.phone}`}><Button variant="outline"><Phone className="mr-2 h-4 w-4" />{config.phoneDisplay}</Button></Link>
          <Button type="button" variant="outline" onClick={copyEmail}><Copy className="mr-2 h-4 w-4" />Copy Email</Button>
          <Link href={config.social.linkedin} target="_blank" rel="noopener noreferrer"><Button variant="outline"><Linkedin className="mr-2 h-4 w-4" />LinkedIn</Button></Link>
          <Link href={config.social.github} target="_blank" rel="noopener noreferrer"><Button variant="outline"><Github className="mr-2 h-4 w-4" />GitHub</Button></Link>
          <Link href={config.resume} target="_blank" rel="noopener noreferrer"><Button variant="outline"><Download className="mr-2 h-4 w-4" />Download Resume</Button></Link>
          <Link href={config.social.instagram} target="_blank" rel="noopener noreferrer"><Button variant="outline" size="icon" aria-label="Instagram"><SiInstagram className="h-4 w-4" /></Button></Link>
          <Link href={config.social.facebook} target="_blank" rel="noopener noreferrer"><Button variant="outline" size="icon" aria-label="Facebook"><SiFacebook className="h-4 w-4" /></Button></Link>
          <Link href={config.social.twitter} target="_blank" rel="noopener noreferrer"><Button variant="outline" size="icon" aria-label="Twitter"><SiX className="h-4 w-4" /></Button></Link>
        </CardContent>
      </Card>
    </SectionWrapper>
  );
}
