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

  return <LocalizedProjectPage projectId={id} />;
}
