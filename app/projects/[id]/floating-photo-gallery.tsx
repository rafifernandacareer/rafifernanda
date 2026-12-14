"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  localizeMediaDescription,
  useLanguage,
} from "../../language";

const photos = [
  {
    src: "/portrait-photography/FC_20221010_0007.JPG",
    alt: "Portrait seorang wanita mengenakan hijab biru",
    width: 768,
    height: 1024,
  },
  {
    src: "/portrait-photography/2E133C12-ECD8-4E71-BB55-0EF77016E3B4.jpg",
    alt: "Dua manekin mengenakan busana merah",
    width: 768,
    height: 768,
  },
  {
    src: "/portrait-photography/4E0AABE0-D39D-4C08-B5CB-6C51AA557F88.jpg",
    alt: "Manekin mengenakan kebaya merah",
    width: 768,
    height: 768,
  },
  {
    src: "/portrait-photography/1480301.jpg",
    alt: "Potret seorang pria di atap gedung",
    width: 768,
    height: 1023,
  },
  {
    src: "/portrait-photography/1480787.jpg",
    alt: "Seorang pria membaca buku dalam cahaya jingga",
    width: 768,
    height: 1023,
  },
  {
    src: "/portrait-photography/1480798.jpg",
    alt: "Seorang pria memainkan ukulele",
    width: 768,
    height: 1023,
  },
  {
    src: "/portrait-photography/1480802.jpg",
    alt: "Seorang pria memegang bola",
    width: 768,
    height: 1023,
  },
  {
    src: "/portrait-photography/FC_20221010_0010.JPG",
    alt: "Potret wisudawati mengenakan toga biru",
    width: 768,
    height: 1024,
  },
  {
    src: "/portrait-photography/FC_20221010_0012.JPG",
    alt: "Wisudawati berpose dengan tali toga",
    width: 768,
    height: 1024,
  },
] as const;

type PhotoCard = (typeof photos)[number];
type PhotoAlbumLayout = {
  columns: PhotoCard[][];
  columnRatios: number[];
};

const emptyPhotoAlbum: PhotoAlbumLayout = {
  columns: [[]],
  columnRatios: [1],
};
let clientPhotoAlbum: PhotoAlbumLayout | null = null;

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

function createPhotoAlbumLayout(): PhotoAlbumLayout {
  const shuffledPhotos = shuffleItems(photos);
  const columnRatios = shuffleItems(
    window.innerWidth <= 600
      ? [0.8, 1.2]
      : [0.65, 0.8, 1, 1.25]
  );
  const ascending = columnRatios.every(
    (ratio, index) => index === 0 || ratio > columnRatios[index - 1]
  );
  const descending = columnRatios.every(
    (ratio, index) => index === 0 || ratio < columnRatios[index - 1]
  );
  if (columnRatios.length > 2 && (ascending || descending)) {
    [columnRatios[0], columnRatios[1]] = [
      columnRatios[1],
      columnRatios[0],
    ];
  }

  const gap = (5 * 96) / 25.4;
  const galleryWidth = Math.min(620, window.innerWidth - gap * 2);
  const availableWidth = galleryWidth - gap * (columnRatios.length - 1);
  const ratioTotal = columnRatios.reduce((total, ratio) => total + ratio, 0);
  const columnWidths = columnRatios.map(
    (ratio) => (availableWidth * ratio) / ratioTotal
  );
  const columns = columnRatios.map(() => [] as PhotoCard[]);
  const columnHeights = columnRatios.map(() => 0);

  for (const photo of shuffledPhotos) {
    const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
    columns[shortestColumn].push(photo);
    columnHeights[shortestColumn] +=
      (columnWidths[shortestColumn] - 10) * (photo.height / photo.width) +
      10 +
      gap;
  }

  return { columns, columnRatios };
}

function getClientPhotoAlbum(): PhotoAlbumLayout {
  if (typeof window === "undefined") return emptyPhotoAlbum;
  clientPhotoAlbum ??= createPhotoAlbumLayout();
  return clientPhotoAlbum;
}

function getServerPhotoAlbum(): PhotoAlbumLayout {
  return emptyPhotoAlbum;
}

function subscribeToPhotoAlbum() {
  return () => {};
}

export default function PortraitPhotoAlbum() {
  const { language, t } = useLanguage();
  const photoAlbum = useSyncExternalStore(
    subscribeToPhotoAlbum,
    getClientPhotoAlbum,
    getServerPhotoAlbum
  );
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoCard | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <>
      <div
        className="portrait-photo-gallery"
        aria-label={t.portraitAlbum}
        data-columns={photoAlbum.columns.length}
        style={{
          gridTemplateColumns: photoAlbum.columnRatios
            .map((ratio) => `${ratio}fr`)
            .join(" "),
        }}
      >
        {photoAlbum.columns.map((column, columnIndex) => (
          <div
            className="portrait-photo-column"
            key={columnIndex}
            role="list"
            aria-label={`${t.portraitAlbum}, ${t.column} ${columnIndex + 1}`}
          >
            {column.map((photo) => (
              <button
                className="portrait-photo-card"
                key={photo.src}
                type="button"
                role="listitem"
                aria-label={`${t.enlargePhoto}: ${localizeMediaDescription(photo.alt, language)}`}
                onClick={() => setSelectedPhoto(photo)}
              >
                <Image
                  className="portrait-photo-image"
                  src={photo.src}
                  alt={localizeMediaDescription(photo.alt, language)}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 600px) 50vw, 25vw"
                  loading="eager"
                />
              </button>
            ))}
          </div>
        ))}
      </div>
      {selectedPhoto && (
        <div
          className="portrait-photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${t.enlargedPhoto}: ${localizeMediaDescription(selectedPhoto.alt, language)}`}
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="portrait-photo-lightbox-close"
            type="button"
            aria-label={t.closePhoto}
            ref={closeButtonRef}
            onClick={() => setSelectedPhoto(null)}
          >
            ×
          </button>
          <Image
            className="portrait-photo-lightbox-image"
            src={selectedPhoto.src}
            alt={localizeMediaDescription(selectedPhoto.alt, language)}
            width={selectedPhoto.width}
            height={selectedPhoto.height}
            sizes="90vw"
            loading="eager"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
