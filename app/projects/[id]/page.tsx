import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedProjectPage from "./localized-project-page";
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

  const isPhotographyProject = ["01", "02", "03", "04"].includes(id);
  const isVideographyProject = id === "10";

  return {
    title: isPhotographyProject
      ? "Photography | Rafi Fernanda"
      : isVideographyProject
        ? "Videography | Rafi Fernanda"
        : `Project ${id} | Rafi Fernanda`,
    description: isPhotographyProject
      ? "Photography portfolio by Rafi Fernanda."
      : isVideographyProject
        ? "Videography portfolio by Rafi Fernanda."
        : `Project ${id} details and media.`,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!projectIds.includes(id)) notFound();

  return <LocalizedProjectPage projectId={id} />;
}
