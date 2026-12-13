"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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

const projectNineMedia = [
  {
    type: "PHOTO",
    src: "/project-09-point-blank.png",
    alt: "Poster promosi akun Point Blank Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-gmail.png",
    alt: "Poster promosi penjualan akun Gmail fresh Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-paypal.png",
    alt: "Poster promosi saldo PayPal Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-call-of-duty.png",
    alt: "Poster jasa rank Call of Duty Mobile Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-rings.png",
    alt: "Render sepasang cincin perak dengan berlian.",
    width: 1024,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-09-gallery-wall.png",
    alt: "Ilustrasi dinding biru dengan bingkai foto dan meja kayu.",
    width: 768,
    height: 1365,
  },
  {
    type: "PHOTO",
    src: "/project-09-contact-book.jpeg",
    alt: "Desain halaman kontak pada buku terbuka.",
    width: 756,
    height: 1344,
  },
  {
    type: "VIDEO",
    src: "/project-09-transition.mp4",
    title: "Video transisi Project 09",
    width: 720,
    height: 1280,
  },
  {
    type: "PHOTO",
    src: "/project-09-authentic-card.jpeg",
    alt: "Desain kartu autentik Fernanda Jewelry.",
    width: 1224,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-09-character-sheet-1.png",
    alt: "Character sheet Rin dengan berbagai pose dan ekspresi.",
    width: 1152,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-09-character-sheet-2.png",
    alt: "Character sheet Baby Rin dengan berbagai pose dan ekspresi.",
    width: 768,
    height: 806,
  },
  {
    type: "VIDEO",
    src: "/project-09-kungfu.mp4",
    title: "Video kungfu",
    width: 720,
    height: 1280,
  },
  {
    type: "VIDEO",
    src: "/project-09-dance.mp4",
    title: "Video dance",
    width: 728,
    height: 1266,
  },
] as const;

type ProjectMedia = (typeof projectNineMedia)[number];
type ProjectPhoto = Extract<ProjectMedia, { type: "PHOTO" }>;
type ProjectVideo = Extract<ProjectMedia, { type: "VIDEO" }>;
type ProjectMediaLayout = {
  columns: ProjectMedia[][];
  columnRatios: number[];
};

const emptyProjectMediaLayout: ProjectMediaLayout = {
  columns: [[]],
  columnRatios: [1],
};
let clientProjectMediaLayout: ProjectMediaLayout | null = null;

function shuffleItems<T>(items: readonly T[]): T[] {
  const shuffledItems = [...items];
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[swapIndex]] = [
      shuffledItems[swapIndex],
      shuffledItems[index],
    ];
  }
  return shuffledItems;
}

function createProjectMediaLayout(): ProjectMediaLayout {
  const shuffledMedia = shuffleItems(projectNineMedia);
  const columnRatios = shuffleItems(
    window.innerWidth <= 600 ? [0.8, 1.2] : [0.65, 0.8, 1, 1.25]
  );
  const ascending = columnRatios.every(
    (ratio, index) => index === 0 || ratio > columnRatios[index - 1]
  );
  const descending = columnRatios.every(
    (ratio, index) => index === 0 || ratio < columnRatios[index - 1]
  );
  if (columnRatios.length > 2 && (ascending || descending)) {
    [columnRatios[0], columnRatios[1]] = [columnRatios[1], columnRatios[0]];
  }

  const gap = (5 * 96) / 25.4;
  const galleryWidth = Math.min(620, window.innerWidth - gap * 2);
  const availableWidth = galleryWidth - gap * (columnRatios.length - 1);
  const ratioTotal = columnRatios.reduce((total, ratio) => total + ratio, 0);
  const columnWidths = columnRatios.map(
    (ratio) => (availableWidth * ratio) / ratioTotal
  );
  const columns = columnRatios.map(() => [] as ProjectMedia[]);
  const columnHeights = columnRatios.map(() => 0);

  for (const media of shuffledMedia) {
    const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
    columns[shortestColumn].push(media);
    columnHeights[shortestColumn] +=
      (columnWidths[shortestColumn] - 10) * (media.height / media.width) +
      10 +
      gap;
  }

  return { columns, columnRatios };
}

function getClientProjectMediaLayout(): ProjectMediaLayout {
  if (typeof window === "undefined") return emptyProjectMediaLayout;
  clientProjectMediaLayout ??= createProjectMediaLayout();
  return clientProjectMediaLayout;
}

function getServerProjectMediaLayout(): ProjectMediaLayout {
  return emptyProjectMediaLayout;
}

function subscribeToProjectMediaLayout() {
  return () => {};
}

export default function ProjectMediaTemplate({
  projectId,
}: {
  projectId: string;
}) {
  const mediaLayout = useSyncExternalStore(
    subscribeToProjectMediaLayout,
    getClientProjectMediaLayout,
    getServerProjectMediaLayout
  );
  const [selectedMedia, setSelectedMedia] = useState<
    ProjectPhoto | ProjectVideo | null
  >(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedMedia) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMedia(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMedia]);

  if (projectId !== "09") {
    return (
      <div
        className="portrait-photo-gallery project-media-template project-media-template--placeholder"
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
            <span className="project-media-placeholder-type">
              {media.type}
            </span>
            <span>PROJECT {projectId}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div
        className="portrait-photo-gallery project-media-template"
        aria-label={`Media Project ${projectId}`}
        data-columns={mediaLayout.columns.length}
        style={{
          gridTemplateColumns: mediaLayout.columnRatios
            .map((ratio) => `${ratio}fr`)
            .join(" "),
        }}
      >
        {mediaLayout.columns.map((column, columnIndex) => (
          <div
            className="portrait-photo-column"
            key={columnIndex}
            role="list"
            aria-label={`Media Project ${projectId}, kolom ${columnIndex + 1}`}
          >
            {column.map((media) =>
              media.type === "VIDEO" ? (
                <button
                  className="portrait-photo-card project-media-video-card"
                  key={media.src}
                  type="button"
                  role="listitem"
                  aria-label={`Perbesar video: ${media.title}`}
                  onClick={() => setSelectedMedia(media)}
                >
                  <video
                    className="project-media-video"
                    playsInline
                    muted
                    preload="metadata"
                    aria-hidden="true"
                    src={media.src}
                  />
                </button>
              ) : (
                <button
                  className="portrait-photo-card"
                  key={media.src}
                  type="button"
                  role="listitem"
                  aria-label={`Perbesar foto: ${media.alt}`}
                  onClick={() => setSelectedMedia(media)}
                >
                  <Image
                    className="portrait-photo-image"
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    sizes="(max-width: 600px) 50vw, 25vw"
                    loading="eager"
                  />
                </button>
              )
            )}
          </div>
        ))}
      </div>
      {selectedMedia && (
        <div
          className="portrait-photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={
            selectedMedia.type === "VIDEO"
              ? `Video diperbesar: ${selectedMedia.title}`
              : `Foto diperbesar: ${selectedMedia.alt}`
          }
          onClick={() => setSelectedMedia(null)}
        >
          <button
            className="portrait-photo-lightbox-close"
            type="button"
            aria-label="Tutup media"
            ref={closeButtonRef}
            onClick={() => setSelectedMedia(null)}
          >
            ×
          </button>
          {selectedMedia.type === "VIDEO" ? (
            <video
              className="project-media-lightbox-video"
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={selectedMedia.title}
              src={selectedMedia.src}
              onClick={(event) => event.stopPropagation()}
            />
          ) : (
            <Image
              className="portrait-photo-lightbox-image"
              src={selectedMedia.src}
              alt={selectedMedia.alt}
              width={selectedMedia.width}
              height={selectedMedia.height}
              sizes="90vw"
              loading="eager"
              onClick={(event) => event.stopPropagation()}
            />
          )}
        </div>
      )}
    </>
  );
}
