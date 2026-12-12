const mediaSlots = [
  { type: "PHOTO", aspectRatio: "3 / 4" },
  { type: "VIDEO", aspectRatio: "16 / 9" },
  { type: "PHOTO", aspectRatio: "1 / 1" },
  { type: "PHOTO", aspectRatio: "4 / 5" },
  { type: "VIDEO", aspectRatio: "16 / 9" },
  { type: "PHOTO", aspectRatio: "3 / 4" },
  { type: "PHOTO", aspectRatio: "1 / 1" },
  { type: "VIDEO", aspectRatio: "16 / 9" },
  { type: "PHOTO", aspectRatio: "4 / 5" },
] as const;

export default function ProjectMediaTemplate({
  projectId,
}: {
  projectId: string;
}) {
  return (
    <div
      className="portrait-photo-gallery project-media-template"
      role="list"
      aria-label={`Template media Project ${projectId}`}
    >
      {mediaSlots.map((media, index) => (
        <div
          className="project-media-placeholder"
          key={`${media.type}-${index}`}
          role="listitem"
          aria-label={`${media.type} ${index + 1}, Project ${projectId}`}
          style={{ aspectRatio: media.aspectRatio }}
        >
          <span className="project-media-placeholder-type">{media.type}</span>
          <span>PROJECT {projectId}</span>
        </div>
      ))}
    </div>
  );
}
