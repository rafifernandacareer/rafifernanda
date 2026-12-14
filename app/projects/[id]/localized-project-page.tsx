"use client";

import Link from "next/link";
import PortraitPhotoAlbum from "./floating-photo-gallery";
import ProjectMediaTemplate from "./project-media-template";
import { useLanguage } from "../../language";

export default function LocalizedProjectPage({
  projectId,
}: {
  projectId: string;
}) {
  const { t } = useLanguage();

  if (projectId === "10") {
    return (
      <main className="project-detail-page">
        <Link className="project-detail-back" href="/#portfolio">
          <span aria-hidden="true">←</span> {t.backToSelectedWork}
        </Link>

        <section
          className="project-detail-content"
          aria-labelledby="project-title"
        >
          <p className="project-detail-kicker">
            {t.project.toUpperCase()} {projectId}
          </p>
          <h1 id="project-title">{t.projectComingSoon}</h1>
          <p className="project-detail-description">{t.projectStory}</p>
          <div className="project-detail-placeholder">
            <span>{t.projectMediaComingSoon}</span>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="project-detail-page project-detail-page--media">
      {projectId === "04" ? (
        <PortraitPhotoAlbum />
      ) : (
        <ProjectMediaTemplate projectId={projectId} />
      )}
      <Link className="project-detail-home" href="/#home">
        {t.home}
      </Link>
    </main>
  );
}
