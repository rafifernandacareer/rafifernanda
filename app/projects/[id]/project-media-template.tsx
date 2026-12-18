"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  localizeMediaDescription,
  useLanguage,
} from "../../language";

function ProjectModelLoading() {
  const { t } = useLanguage();
  return (
    <div className="project-media-model-loading" role="status">
      {t.loadingViewer}
    </div>
  );
}

const ProjectStlViewer = dynamic(() => import("./project-stl-viewer"), {
  ssr: false,
  loading: ProjectModelLoading,
});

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

const projectOneMedia = [
  {
    type: "PHOTO",
    category: "architectural",
    src: "/project-01-mosque-facade.jpg",
    alt: "Fasad masjid dengan kubah, ornamen geometris, dan langit biru.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "architectural",
    src: "/project-01-mosque-minaret.jpg",
    alt: "Menara masjid menjulang di bawah langit biru.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "architectural",
    src: "/project-01-traffic-light.jpg",
    alt: "Lampu lalu lintas menyala merah di bawah langit mendung dengan kabel listrik.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "landscape",
    src: "/portfolio-project-01.jpg",
    alt: "Perahu dan pantulan bendera merah putih di tepi pantai.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/project-01-city-park-performer.jpg",
    alt: "Pengunjung berkostum robot di area Taman Kota Kuningan.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "architectural",
    src: "/project-01-floodlights.jpg",
    alt: "Lampu sorot tinggi terlihat di bawah langit mendung.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "landscape",
    src: "/project-02-city-park-overview.jpg",
    alt: "Keramaian pagi di Taman Kota Kuningan.",
    width: 769,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "landscape",
    src: "/project-02-red-stairs.jpg",
    alt: "Pengunjung di tangga merah Taman Kota Kuningan.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "landscape",
    src: "/project-02-tunnel-construction.jpg",
    alt: "Pembangunan terowongan dan struktur jalan di kawasan perbukitan.",
    width: 1361,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "landscape",
    src: "/project-02-night-sky-mosque.jpg",
    alt: "Langit malam ungu berbintang di atas permukiman dan menara masjid.",
    width: 1023,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "product",
    src: "/portfolio-project-03.jpg",
    alt: "Cincin pria minimalis perak dalam foto produk.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/FC_20221010_0007.JPG",
    alt: "Portrait seorang wanita mengenakan hijab biru",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/2E133C12-ECD8-4E71-BB55-0EF77016E3B4.jpg",
    alt: "Dua manekin mengenakan busana merah",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/4E0AABE0-D39D-4C08-B5CB-6C51AA557F88.jpg",
    alt: "Manekin mengenakan kebaya merah",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/1480301.jpg",
    alt: "Potret seorang pria di atap gedung",
    width: 768,
    height: 1023,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/1480787.jpg",
    alt: "Seorang pria membaca buku dalam cahaya jingga",
    width: 768,
    height: 1023,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/1480798.jpg",
    alt: "Seorang pria memainkan ukulele",
    width: 768,
    height: 1023,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/1480802.jpg",
    alt: "Seorang pria memegang bola",
    width: 768,
    height: 1023,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/FC_20221010_0010.JPG",
    alt: "Potret wisudawati mengenakan toga biru",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    category: "portrait",
    src: "/portrait-photography/FC_20221010_0012.JPG",
    alt: "Wisudawati berpose dengan tali toga",
    width: 768,
    height: 1024,
  },
] as const;

const projectFiveMedia = [
  {
    type: "PHOTO",
    src: "/project-05-fiper-store-logo.png",
    alt: "Logo Fiper Store hitam pada latar putih.",
    width: 768,
    height: 960,
  },
  {
    type: "PHOTO",
    src: "/project-05-codm-weapon-promo.webp",
    alt: "Poster promo Call of Duty Mobile dengan senjata legendaris.",
    width: 768,
    height: 960,
  },
  {
    type: "PHOTO",
    src: "/project-05-hey-sa-logo.png",
    alt: "Logo Hey Sa berwarna pirus.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-banner.webp",
    alt: "Banner SegeRin dengan judul Segar Setiap Saat.",
    width: 3325,
    height: 491,
  },
  {
    type: "PHOTO",
    src: "/project-05-rf-monogram.png",
    alt: "Logo monogram RF hitam.",
    width: 1152,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-custom-ring-promo.jpg",
    alt: "Poster promosi desain cincin custom Fernanda Jewelry.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-05-leo-putra-ring-ad.webp",
    alt: "Poster produk cincin emas dari Toko Mas Leo Putra.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-leo-putra-pendant-ad.webp",
    alt: "Poster kalung emas dari Toko Mas Leo Putra.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-drinks-promo.webp",
    alt: "Poster promosi menu minuman SegeRin.",
    width: 768,
    height: 1379,
  },
  {
    type: "PHOTO",
    src: "/portfolio-project-05.webp",
    alt: "Poster promosi tiga varian minuman SegeRin.",
    width: 1228,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-milo-promo.webp",
    alt: "Poster promo Milo SegeRin.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-qris-promo.webp",
    alt: "Poster pembayaran QRIS SegeRin.",
    width: 768,
    height: 1172,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-sugar-options.webp",
    alt: "Infografik pilihan kadar gula minuman SegeRin.",
    width: 1152,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-fernanda-jewelry-logo.jpg",
    alt: "Logo Fernanda Jewelry berwarna biru.",
    width: 847,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-ring-color-options.jpg",
    alt: "Poster pilihan warna cincin emas, rose gold, dan perak.",
    width: 771,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-gemstone-promo.jpg",
    alt: "Poster pilihan batu permata imitasi, mulia, dan berlian.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-05-ring-size-chart.jpg",
    alt: "Tabel ukuran cincin berdasarkan keliling dan diameter.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-ring-measuring-guide.jpg",
    alt: "Panduan mengukur jari untuk menentukan ukuran cincin.",
    width: 768,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-sausage-product.jpg",
    alt: "Foto produk sosis SegeRin dalam kemasan.",
    width: 1211,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-fries-product.jpg",
    alt: "Foto produk kentang goreng SegeRin.",
    width: 1211,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-05-segerin-nuggets-product.jpg",
    alt: "Foto produk nugget SegeRin dalam kemasan.",
    width: 1211,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-09-authentic-card.jpeg",
    alt: "Desain kartu autentik Fernanda Jewelry.",
    width: 1224,
    height: 768,
  },
] as const;

const projectSixMedia = [
  {
    type: "PHOTO",
    src: "/project-06-fantasy-battle.jpg",
    alt: "Ilustrasi pertarungan fantasi antara pendekar berzirah ungu dan makhluk yang terikat rantai.",
    width: 1080,
    height: 648,
  },
  {
    type: "PHOTO",
    src: "/project-06-golden-warrior.jpg",
    alt: "Ilustrasi pendekar fantasi berbusana putih dan emas di tengah hutan berkabut.",
    width: 768,
    height: 961,
  },
] as const;

const projectSevenMedia = [
  {
    type: "MODEL",
    src: "/project-07-model-01.stl",
    preview: "/project-07-model-01-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-02.stl",
    preview: "/project-07-model-02-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-03.stl",
    preview: "/project-07-model-03-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-04.stl",
    preview: "/project-07-model-04-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-05.stl",
    preview: "/project-07-model-05-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-06.stl",
    preview: "/project-07-model-06-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-07.stl",
    preview: "/project-07-model-07-preview.png",
    width: 512,
    height: 512,
  },
  {
    type: "MODEL",
    src: "/project-07-model-08.stl",
    preview: "/project-07-model-08-preview.png",
    width: 512,
    height: 512,
  },
] as const;

const projectNineMedia = [
  {
    type: "PHOTO",
    src: "/portfolio-project-09.webp",
    alt: "Poster promosi akun Point Blank Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-gmail.webp",
    alt: "Poster promosi penjualan akun Gmail fresh Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-paypal.webp",
    alt: "Poster promosi saldo PayPal Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-call-of-duty.webp",
    alt: "Poster jasa rank Call of Duty Mobile Fiper Store.",
    width: 768,
    height: 1024,
  },
  {
    type: "PHOTO",
    src: "/project-09-rings.webp",
    alt: "Render sepasang cincin perak dengan berlian.",
    width: 1024,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-09-gallery-wall.webp",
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
    src: "/project-09-character-sheet-1.webp",
    alt: "Character sheet Rin dengan berbagai pose dan ekspresi.",
    width: 1152,
    height: 768,
  },
  {
    type: "PHOTO",
    src: "/project-09-character-sheet-2.webp",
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

const projectTenMedia = [
  {
    type: "VIDEO",
    src: "/project-09-transition.mp4",
    title: "Video transisi",
    width: 720,
    height: 1280,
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

type ProjectMedia =
  | (typeof projectOneMedia)[number]
  | (typeof projectFiveMedia)[number]
  | (typeof projectSixMedia)[number]
  | (typeof projectSevenMedia)[number]
  | (typeof projectNineMedia)[number]
  | (typeof projectTenMedia)[number];
type ProjectPhoto = Extract<ProjectMedia, { type: "PHOTO" }>;
type ProjectVideo = Extract<ProjectMedia, { type: "VIDEO" }>;
type ProjectModel = Extract<ProjectMedia, { type: "MODEL" }>;
type ProjectMediaLayout = {
  columns: ProjectMedia[][];
  columnRatios: number[];
};

const emptyProjectMediaLayout: ProjectMediaLayout = {
  columns: [[]],
  columnRatios: [1],
};
const clientProjectMediaLayouts = new Map<string, ProjectMediaLayout>();
type PhotographyCategory =
  | "all"
  | "landscape"
  | "portrait"
  | "product"
  | "architectural";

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

function createProjectMediaLayout(
  media: readonly ProjectMedia[]
): ProjectMediaLayout {
  const shuffledMedia = shuffleItems(media);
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

function getClientProjectMediaLayout(
  projectId: string,
  category: PhotographyCategory
): ProjectMediaLayout {
  if (typeof window === "undefined") return emptyProjectMediaLayout;
  const cacheKey = `${projectId}:${category}`;
  const cachedLayout = clientProjectMediaLayouts.get(cacheKey);
  if (cachedLayout) return cachedLayout;

  const media =
    projectId === "01" ||
    projectId === "02" ||
    projectId === "03" ||
    projectId === "04"
      ? category === "all"
        ? projectOneMedia
        : projectOneMedia.filter((item) => item.category === category)
      : projectId === "05"
        ? projectFiveMedia
        : projectId === "06"
          ? projectSixMedia
          : projectId === "07"
            ? projectSevenMedia
            : projectId === "10"
              ? projectTenMedia
              : projectNineMedia;
  const layout = createProjectMediaLayout(media);
  clientProjectMediaLayouts.set(cacheKey, layout);
  return layout;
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
  const { language, t } = useLanguage();
  const isPhotographyProject = ["01", "02", "03", "04"].includes(projectId);
  const [selectedCategory, setSelectedCategory] =
    useState<PhotographyCategory>("all");
  const getMediaLayout = useCallback(
    () => getClientProjectMediaLayout(projectId, selectedCategory),
    [projectId, selectedCategory]
  );
  const mediaLayout = useSyncExternalStore(
    subscribeToProjectMediaLayout,
    getMediaLayout,
    getServerProjectMediaLayout
  );
  const [selectedMedia, setSelectedMedia] = useState<
    ProjectPhoto | ProjectVideo | ProjectModel | null
  >(null);
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openMedia = (media: ProjectMedia) => {
    setIsDescriptionVisible(false);
    setSelectedMedia(media);
  };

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

  if (
    projectId !== "01" &&
    projectId !== "02" &&
    projectId !== "03" &&
    projectId !== "04" &&
    projectId !== "05" &&
    projectId !== "06" &&
    projectId !== "07" &&
    projectId !== "09" &&
    projectId !== "10"
  ) {
    return (
      <div
        className="portrait-photo-gallery project-media-template project-media-template--placeholder"
        role="list"
        aria-label={`${t.mediaTemplate} ${projectId}`}
      >
        {mediaSlots.map((media, index) => (
          <div
            className="project-media-placeholder"
            key={`${media.type}-${index}`}
            role="listitem"
            aria-label={`${media.type === "VIDEO" ? t.video : t.photo} ${index + 1}, ${t.project} ${projectId}`}
            style={{ aspectRatio: media.aspectRatio }}
          >
            <span className="project-media-placeholder-type">
              {media.type === "VIDEO" ? t.video.toUpperCase() : t.photo.toUpperCase()}
            </span>
            <span>
              {t.project.toUpperCase()} {projectId}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {isPhotographyProject && (
        <div
          className="project-media-filters"
          role="group"
          aria-label={t.photographyFilters}
        >
          {(
            [
              ["all", t.allPhotos],
              ["landscape", t.landscape],
              ["portrait", t.portrait],
              ["product", t.product],
              ["architectural", t.architectural],
            ] as const
          ).map(([category, label]) => (
            <button
              className="project-media-filter"
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        className={`portrait-photo-gallery project-media-template${isPhotographyProject ? " project-media-template--filtered" : ""}`}
        aria-label={`${t.mediaGallery} ${projectId}`}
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
            aria-label={`${t.mediaGallery} ${projectId}, ${t.column} ${columnIndex + 1}`}
          >
            {column.map((media, index) => {
              if (media.type === "VIDEO") {
                return (
                  <button
                    className="portrait-photo-card project-media-video-card"
                    key={media.src}
                    type="button"
                    role="listitem"
                    aria-label={`${t.enlargeVideo}: ${localizeMediaDescription(media.title, language)}`}
                    onClick={() => openMedia(media)}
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
                );
              }

              if (media.type === "MODEL") {
                return (
                  <button
                    className="portrait-photo-card project-media-model-card"
                    key={media.src}
                    type="button"
                    role="listitem"
                    aria-label={t.open3DModel}
                    onClick={() => openMedia(media)}
                  >
                    <Image
                      className="portrait-photo-image"
                      src={media.preview}
                      alt=""
                      width={media.width}
                      height={media.height}
                      sizes="(max-width: 600px) 50vw, 25vw"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </button>
                );
              }

              return (
                <button
                  className="portrait-photo-card"
                  key={media.src}
                  type="button"
                  role="listitem"
                  aria-label={`${t.enlargePhoto}: ${localizeMediaDescription(media.alt, language)}`}
                  onClick={() => openMedia(media)}
                >
                  <Image
                    className="portrait-photo-image"
                    src={media.src}
                    alt={localizeMediaDescription(media.alt, language)}
                    width={media.width}
                    height={media.height}
                    sizes="(max-width: 600px) 50vw, 25vw"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {selectedMedia && (
        <div
          className={`portrait-photo-lightbox${isDescriptionVisible ? "" : " is-description-hidden"}`}
          role="dialog"
          aria-modal="true"
          aria-label={
            selectedMedia.type === "VIDEO"
              ? `${t.enlargedVideo}: ${localizeMediaDescription(selectedMedia.title, language)}`
              : selectedMedia.type === "MODEL"
                ? t.interactive3DModel
                : `${t.enlargedPhoto}: ${localizeMediaDescription(selectedMedia.alt, language)}`
          }
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedMedia(null);
            }
          }}
        >
          <button
            className="portrait-photo-lightbox-close"
            type="button"
            aria-label={t.closeMedia}
            ref={closeButtonRef}
            onClick={() => setSelectedMedia(null)}
          >
            ×
          </button>
          <div
            className="project-media-lightbox-content"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedMedia(null);
              }
            }}
          >
            {selectedMedia.type === "VIDEO" ? (
              <video
                className="project-media-lightbox-video"
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label={localizeMediaDescription(selectedMedia.title, language)}
                src={selectedMedia.src}
                onClick={(event) => event.stopPropagation()}
              />
            ) : selectedMedia.type === "MODEL" ? (
              <ProjectStlViewer
                key={selectedMedia.src}
                src={selectedMedia.src}
              />
            ) : (
              <Image
                className="portrait-photo-lightbox-image"
                src={selectedMedia.src}
                alt={localizeMediaDescription(selectedMedia.alt, language)}
                width={selectedMedia.width}
                height={selectedMedia.height}
                sizes="90vw"
                loading="eager"
                onClick={(event) => event.stopPropagation()}
              />
            )}
          </div>
          <div className="project-media-lightbox-footer">
            <button
              className="project-media-description-toggle"
              type="button"
              aria-label={
                isDescriptionVisible ? t.hideDescription : t.showDescription
              }
              aria-expanded={isDescriptionVisible}
              aria-controls="project-media-lightbox-description"
              onClick={() => setIsDescriptionVisible((visible) => !visible)}
            >
              {t.descriptionLabel}
            </button>
            <p
              aria-hidden={!isDescriptionVisible}
              className="project-media-lightbox-description"
              id="project-media-lightbox-description"
            >
              <span className="project-media-lightbox-description-text">
                {selectedMedia.type === "VIDEO"
                  ? localizeMediaDescription(selectedMedia.title, language)
                  : selectedMedia.type === "MODEL"
                    ? t.interactive3DModel
                    : localizeMediaDescription(selectedMedia.alt, language)}
              </span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
