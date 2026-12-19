"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/data/config";

export default function ResumeView() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to portfolio
      </Link>
      <div className="rounded-2xl border border-border bg-card p-8">
        <h1 className="text-3xl font-bold">Viraj Patil - Résumé</h1>
        <p className="mt-3 text-muted-foreground">
          The latest approved resume is hosted in Google Drive.
        </p>
        <Link href={config.resume} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex">
          <Button>
            View Resume <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </main>
  );
}
