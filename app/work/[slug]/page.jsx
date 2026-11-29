"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import ZeniaShell from "@/zenia/ZeniaShell";
import ProjectPage from "@/zenia/components/ProjectPage";
import { projects } from "@/zenia/constants/projects";

export default function ZeniaProject({ params }) {
  const { slug } = use(params);
  if (!projects[slug]) notFound();

  return (
    <ZeniaShell>
      <ProjectPage slug={slug} />
    </ZeniaShell>
  );
}
