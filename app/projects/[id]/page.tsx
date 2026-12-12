import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortraitPhotoAlbum from "./floating-photo-gallery";
import ProjectMediaTemplate from "./project-media-template";
import "./project-detail.css";

const projectIds = Array.from({ length: 10 }, (_, index) =>
  String(index + 1).padStart(2, "0")
);

export function generateStaticParams() {
  return projectIds.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  if (!projectIds.includes(id)) notFound();

  return {
    title: `Project ${id} | Rafi Fernanda`,
    description: `Project ${id} details and media.`,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!projectIds.includes(id)) notFound();

  if (id === "10") {
    return (
      <main className="project-detail-page">
        <Link className="project-detail-back" href="/#portfolio">
          <span aria-hidden="true">←</span> Back to selected work
        </Link>

        <section
          className="project-detail-content"
          aria-labelledby="project-title"
        >
          <p className="project-detail-kicker">PROJECT {id}</p>
          <h1 id="project-title">Project details coming soon.</h1>
          <p className="project-detail-description">
            This page is ready for the story, visuals, and details of this
            project.
          </p>
          <div className="project-detail-placeholder">
            <span>Project description and media will be added here.</span>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="project-detail-page project-detail-page--media">
      {id === "04" ? (
        <PortraitPhotoAlbum />
      ) : (
        <ProjectMediaTemplate projectId={id} />
      )}
      <Link className="project-detail-home" href="/#home">
        Home
      </Link>
    </main>
  );
}
