"use client";

import Link from "next/link";
import ProjectMediaTemplate from "./project-media-template";
import { useLanguage } from "../../language";

export default function LocalizedProjectPage({
  projectId,
}: {
  projectId: string;
}) {
  const { t } = useLanguage();

  return (
    <main className="project-detail-page project-detail-page--media">
      <ProjectMediaTemplate projectId={projectId} />
      <Link className="project-detail-home" href="/#home">
        {t.home}
      </Link>
    </main>
  );
}
