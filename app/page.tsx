
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { translateSkillName, useLanguage } from "./language";
import "./portfolio.css";

type Orb = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  color: string;
};

type AchievementPhoto = {
  label: string;
  description?: string;
  fit?: "fill" | "cover";
  left: number;
  top: number;
  width: number;
  height: number;
  src?: string;
};

type AchievementPhotoWithImage = AchievementPhoto & { src: string };

type AchievementZoom = {
  photo: AchievementPhotoWithImage;
  phase: "opening" | "open" | "closing";
};

type MenuNavigationTarget = "home" | "about" | "portfolio" | "achievement";

// Inner edges measured on the 768 x 1365 wall artwork.
function frameBounds(x: number, y: number, width: number, height: number) {
  return {
    left: (x / 768) * 100,
    top: (y / 1365) * 100,
    width: (width / 768) * 100,
    height: (height / 1365) * 100,
  };
}

const achievementPhotos: AchievementPhoto[] = [
  {
    label: "Foto di bingkai sebelah kiri",
    description: "Online Food Business SEGERIN 2024 - Present",
    ...frameBounds(68, 428, 60, 84),
    src: "/achievement-segerin.jpg",
  },
  {
    label: "Foto di bingkai atas kiri",
    description:
      "Data Collection Freelance at ConsultBae India Pvt Ltd. 2026",
    ...frameBounds(181.5, 343, 78, 105.5),
    src: "/achievement-consultbae.jpg",
  },
  { label: "Foto di bingkai bawah kiri", ...frameBounds(174.5, 495.5, 90.5, 77) },
  {
    label: "Foto di bingkai tengah",
    description:
      "Bisnis Custom Perhiasan Fernanda Jewelry 2023 - Sekarang",
    ...frameBounds(307.5, 430.5, 109.5, 144.5),
    src: "/achievement-fernanda-jewelry.jpg",
  },
  {
    label: "Foto di bingkai atas tengah",
    description: "Kegiatan Magang di Toko Mas Leo Putra 2022",
    ...frameBounds(465.5, 294.5, 111, 152),
    src: "/achievement-clock-frame-photo.jpg",
  },
  {
    label: "Foto di bingkai hitam",
    description: "Bisnis Game Online Fiper Store 2021 - Sekarang",
    ...frameBounds(470.5, 495.5, 102, 137),
    src: "/achievement-fiper-store.jpg",
  },
  {
    label: "Foto proyek konstruksi Rafi Fernanda",
    description:
      "Juara 1 Foto Konstruksi Indonesia oleh KemenPUPR dan LPJK 2019",
    ...frameBounds(631, 406.5, 92, 80.5),
    src: "/achievement-konstruksi-2019.jpg",
    fit: "fill",
  },
];

const framedAchievementPhotos = achievementPhotos.filter(
  (photo): photo is AchievementPhotoWithImage => photo.src !== undefined
);
const emptyAchievementPhotos = achievementPhotos.filter(
  (photo) => photo.src === undefined
);

const portfolioProjects = [
  { id: "01", type: "image", src: "/portfolio-project-01.jpg", width: 768, height: 1024 },
  { id: "10", type: "video", src: "/project-09-transition.mp4", width: 720, height: 1280 },
  { id: "05", type: "image", src: "/portfolio-project-05.webp", width: 1224, height: 816 },
  { id: "06", type: "image", src: "/portfolio-project-06.jpg", width: 1080, height: 1351 },
  { id: "07", type: "image", src: "/portfolio-project-07.webp", width: 1440, height: 900 },
  { id: "09", type: "image", src: "/portfolio-project-09.webp", width: 768, height: 1024 },
] as const;

const toolkitSkills = [
  {
    name: "Photoshop",
    mark: "Ps",
    icon: "photoshop",
    rating: 3,
    isAdobe: true,
    row: 1,
  },
  {
    name: "Illustrator",
    mark: "Ai",
    icon: "illustrator",
    rating: 3,
    isAdobe: true,
    row: 2,
  },
  {
    name: "Lightroom",
    mark: "Lr",
    icon: "lightroom",
    rating: 3,
    isAdobe: true,
    row: 3,
  },
  {
    name: "Premiere Pro",
    mark: "Pr",
    icon: "premiere",
    rating: 3,
    isAdobe: true,
    row: 4,
  },
  {
    name: "After Effects",
    mark: "Ae",
    icon: "after-effects",
    rating: 3,
    isAdobe: true,
    row: 5,
  },
  {
    name: "CapCut",
    mark: "",
    icon: "capcut",
    rating: 4,
    isAdobe: false,
    row: 6,
  },
  { name: "Canva", mark: "", icon: "canva", rating: 4, isAdobe: false, row: 1 },
  {
    name: "AI Generative",
    mark: "",
    icon: "ai-generative",
    rating: 5,
    isAdobe: false,
    row: 2,
  },
  { name: "MatrixGold", mark: "", icon: "matrixgold", rating: 3, isAdobe: false, row: 3 },
  { name: "Affinity", mark: "", icon: "affinity", rating: 3, isAdobe: false, row: 4 },
  {
    name: "Microsoft Office",
    mark: "",
    icon: "microsoft-office",
    rating: 4,
    isAdobe: false,
    row: 5,
  },
  { name: "VS Code", mark: "", icon: "vscode", rating: 3, isAdobe: false, row: 6 },
  { name: "Photography", mark: "", icon: "photography", rating: 5, isAdobe: false, row: 1 },
  { name: "Videography", mark: "", icon: "videography", rating: 4, isAdobe: false, row: 2 },
  {
    name: "Multimedia Editing",
    mark: "",
    icon: "multimedia",
    rating: 3,
    isAdobe: false,
    row: 3,
  },
  { name: "Jewelry Manufacturing", mark: "", icon: "jewelry-manufacturing", rating: 5, isAdobe: false, row: 4 },
  { name: "Graphic Design", mark: "GD", icon: "graphic-design", rating: 4, isAdobe: false, row: 5 },
  { name: "Technical Drawing", mark: "TD", icon: "technical-drawing", rating: 4, isAdobe: false, row: 6 },
  { name: "English Proficiency", mark: "EP", icon: "english-proficiency", rating: 3, isAdobe: false, row: 1 },
  { name: "Illustrating", mark: "Il", icon: "illustrating", rating: 3, isAdobe: false, row: 2 },
  { name: "Social Media Managing", mark: "SM", icon: "social-media-managing", rating: 5, isAdobe: false, row: 3 },
  { name: "Digital Marketing", mark: "DM", icon: "digital-marketing", rating: 4, isAdobe: false, row: 4 },
  { name: "E-commerce Managing", mark: "EC", icon: "ecommerce-management", rating: 5, isAdobe: false, row: 5 },
  { name: "Business Managing", mark: "BM", icon: "business-managing", rating: 5, isAdobe: false, row: 6 },
] as const;

function AchievementClock({
  gradientId,
}: {
  gradientId: string;
}) {
  const [localTime, setLocalTime] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setLocalTime(new Date());
    updateTime();
    const intervalId = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const seconds = localTime?.getSeconds() ?? 0;
  const minutes = localTime?.getMinutes() ?? 0;
  const hours = localTime?.getHours() ?? 0;
  const secondAngle = seconds * 6;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const hourAngle = ((hours % 12) + minutes / 60) * 30;

  return (
    <div
      className="achievement-clock"
      role="img"
      aria-label={
        localTime
          ? `Local time: ${localTime.toLocaleTimeString()}`
          : "Local time clock"
      }
    >
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id={gradientId} cx="34%" cy="25%" r="78%">
            <stop offset="0%" stopColor="#f8efd9" />
            <stop offset="70%" stopColor="#e9ddc0" />
            <stop offset="100%" stopColor="#c9b894" />
          </radialGradient>
          <linearGradient id={`${gradientId}-bezel`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f2dfb6" />
            <stop offset="28%" stopColor="#8b6944" />
            <stop offset="62%" stopColor="#d3b77f" />
            <stop offset="100%" stopColor="#60452f" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="#453225" />
        <circle cx="100" cy="100" r="95" fill={`url(#${gradientId}-bezel)`} />
        <circle cx="100" cy="100" r="89" fill={`url(#${gradientId})`} stroke="#887450" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="85" fill="none" stroke="#fbf4e3" strokeOpacity="0.62" strokeWidth="1" />
        {Array.from({ length: 60 }, (_, index) => {
          const isHourMark = index % 5 === 0;

          return (
            <line
              key={index}
              x1="100"
              y1={isHourMark ? "14" : "17"}
              x2="100"
              y2={isHourMark ? "27" : "21"}
              stroke="#4a3928"
              strokeWidth={isHourMark ? "2.2" : "0.8"}
              transform={`rotate(${index * 6} 100 100)`}
            />
          );
        })}
        {Array.from({ length: 12 }, (_, index) => {
          const angle = (index * Math.PI) / 6;
          const x = 100 + 63 * Math.sin(angle);
          const y = 100 - 63 * Math.cos(angle);

          return (
            <text
              key={index}
              x={Number(x.toFixed(3))}
              y={Number(y.toFixed(3))}
              fill="#30271d"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="17"
              fontWeight="600"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {index === 0 ? 12 : index}
            </text>
          );
        })}
        <path
          d="M100 105 C96 94 91 73 94 57 C97 62 103 62 106 57 C109 75 104 95 100 105Z"
          fill="#29251f"
          stroke="#594936"
          strokeWidth="1"
          transform={`rotate(${hourAngle} 100 100)`}
        />
        <path
          d="M100 104 C98 91 97 56 98 34 Q100 25 102 34 C103 57 102 91 100 104Z"
          fill="#302a22"
          stroke="#67563d"
          strokeWidth="0.8"
          transform={`rotate(${minuteAngle} 100 100)`}
        />
        <line
          x1="100"
          y1="119"
          x2="100"
          y2="27"
          stroke="#8b4935"
          strokeLinecap="round"
          strokeWidth="1.3"
          transform={`rotate(${secondAngle} 100 100)`}
        />
        <circle cx="100" cy="100" r="7" fill="#3c3023" />
        <circle cx="100" cy="100" r="3.5" fill="#c6a96f" />
      </svg>
    </div>
  );
}

function ClickHint() {
  return (
    <svg className="click-hint" aria-hidden="true" viewBox="0 0 32 32">
      <circle cx="9" cy="7" r="6" fill="none" stroke="#4c6f82" strokeWidth="1" />
      <path
        d="M7 17V7a2 2 0 0 1 4 0v7-2a2 2 0 0 1 4 0v2-1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v5c0 4-2 5-2 9H10c0-3-4-6-7-10-2-3 0-5 4-2Z"
        fill="white" stroke="#263c48" strokeWidth="1" strokeLinejoin="round"
      />
    </svg>
  );
}

function useClickHint<T extends HTMLElement>(key: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      // Storage may be disabled. Keep the hint usable for this visit.
    }
    section.setAttribute("data-show-hint", "");
    function syncHint(event: StorageEvent) {
      if (event.key === key && event.newValue) {
        section?.removeAttribute("data-show-hint");
      }
    }
    window.addEventListener("storage", syncHint);
    return () => window.removeEventListener("storage", syncHint);
  }, [key]);

  function dismiss() {
    ref.current?.removeAttribute("data-show-hint");
    try {
      localStorage.setItem(key, "1");
    } catch {
      // The action must still work without storage access.
    }
  }

  return [ref, dismiss] as const;
}

export default function Home() {
  const [portfolioRef, dismissPortfolioHint] =
    useClickHint<HTMLElement>("portfolio-see-more-clicked");
  const [achievementWallRef, dismissAchievementHint] =
    useClickHint<HTMLDivElement>("achievement-photo-clicked");
  const [contactHintRef, dismissContactHint] =
    useClickHint<HTMLAnchorElement>("contact-link-clicked");
  const { language, openLanguageSelector, t } = useLanguage();
  const fieldRef = useRef<HTMLDivElement>(null);
  const skillNavigationRef = useRef<(() => void) | null>(null);
  const menuNavigationRef =
    useRef<((target: MenuNavigationTarget) => void) | null>(null);
  const achievementZoomCloseButtonRef = useRef<HTMLButtonElement>(null);
  const achievementFrameTriggerRef = useRef<HTMLButtonElement | null>(null);
  const bookTransitionVideoRef = useRef<HTMLVideoElement>(null);
  const bookTransitionReverseVideoRef = useRef<HTMLVideoElement>(null);
  const bookTransitionPhotoRef = useRef<HTMLImageElement>(null);
  const bookContactPhotoRef = useRef<HTMLImageElement>(null);
  const siteMenuToggleRef = useRef<HTMLButtonElement>(null);
  const contactNavigationRef = useRef<(() => void) | null>(null);
  const autoplayLabelsRef = useRef({
    play: t.playAutoplay,
    pause: t.pauseAutoplay,
  });
  const [isSiteMenuOpen, setIsSiteMenuOpen] = useState(false);
  const [achievementZoom, setAchievementZoom] =
    useState<AchievementZoom | null>(null);

  useEffect(() => {
    autoplayLabelsRef.current = {
      play: t.playAutoplay,
      pause: t.pauseAutoplay,
    };
  }, [t.playAutoplay, t.pauseAutoplay]);

  useEffect(() => {
    if (achievementZoom?.phase !== "opening") return;

    const frameId = window.requestAnimationFrame(() => {
      setAchievementZoom((current) =>
        current?.phase === "opening" ? { ...current, phase: "open" } : current
      );
      achievementZoomCloseButtonRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [achievementZoom?.phase]);

  useEffect(() => {
    if (!achievementZoom || achievementZoom.phase === "closing") return;

    const previousOverflow = document.body.style.overflow;
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousScrollbarGutter = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAchievementZoom((current) =>
          current ? { ...current, phase: "closing" } : current
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      root.style.overflow = previousRootOverflow;
      root.style.scrollbarGutter = previousScrollbarGutter;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [Boolean(achievementZoom)]);

  useEffect(() => {
    if (achievementZoom?.phase !== "closing") return;

    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 400;
    const timeoutId = window.setTimeout(() => {
      setAchievementZoom(null);
      achievementFrameTriggerRef.current?.focus();
    }, duration);

    return () => window.clearTimeout(timeoutId);
  }, [achievementZoom?.phase]);

  const zoomToAchievementPhoto = (
    photo: AchievementPhotoWithImage,
    trigger: HTMLButtonElement,
    phase: AchievementZoom["phase"] = "opening"
  ): void => {
    achievementFrameTriggerRef.current = trigger;
    setAchievementZoom({ photo, phase });
  };

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const hero = field.parentElement;
    if (!hero) return;
    const pageRoot = hero.parentElement;
    if (!pageRoot) return;

    const portfolioSection =
      hero.parentElement?.querySelector<HTMLElement>("#portfolio");
    const portfolioStage =
      portfolioSection?.querySelector<HTMLElement>(".portfolio-stage");
    const preview = portfolioSection?.querySelector<HTMLVideoElement>(
      ".portfolio-media-photo video[data-src]"
    );
    let previewObserver: IntersectionObserver | undefined;
    let previewNearby = !("IntersectionObserver" in window);
    let previewCovered = false;

    function syncPreview() {
      if (!preview) return;
      if (!previewNearby || previewCovered) {
        preview.pause();
        return;
      }
      if (!preview.src && preview.dataset.src) preview.src = preview.dataset.src;
      void preview.play().catch(() => {
        // Playback may be interrupted by scrolling away or browser policy.
      });
    }

    if (preview && portfolioSection && "IntersectionObserver" in window) {
      previewObserver = new IntersectionObserver(
        ([entry]) => {
          previewNearby = entry.isIntersecting;
          syncPreview();
        },
        { rootMargin: "100% 0px" }
      );
      previewObserver.observe(portfolioSection);
    } else {
      syncPreview();
    }
    const portfolioMediaCards =
      portfolioSection?.querySelectorAll<HTMLElement>(".portfolio-media-card");
    const portfolioMediaCount =
      portfolioSection?.querySelector<HTMLElement>(".portfolio-media-count");
    const portfolioMediaStage =
      portfolioSection?.querySelector<HTMLElement>(".portfolio-media-stage");
    const portfolioMediaFinalPage =
      portfolioSection?.querySelector<HTMLElement>(".portfolio-media-final-page");
    const portfolioMediaFinalContent =
      portfolioSection?.querySelector<HTMLElement>(".portfolio-media-final-content");
    const achievementCopy =
      pageRoot?.querySelector<HTMLElement>("#achievement .achievement-copy");
    const achievementWall =
      pageRoot?.querySelector<HTMLElement>("#achievement .achievement-wall");
    const portfolioSkillsGrid =
      portfolioSection?.querySelector<HTMLElement>(".portfolio-skills-grid");
    const portfolioSkillItems =
      portfolioSection?.querySelectorAll<HTMLElement>(".portfolio-skill-item");
    let gridObserver: IntersectionObserver | undefined;
    if (portfolioSkillsGrid && "IntersectionObserver" in window) {
      gridObserver = new IntersectionObserver(([entry]) => {
        portfolioSkillsGrid.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
      gridObserver.observe(portfolioSkillsGrid);
    }
    const toolkitPageSize = Math.ceil((portfolioSkillItems?.length ?? 0) / 2);
    const itemDuration = 0.06;
    const itemStagger = toolkitPageSize > 1
      ? (0.24 - itemDuration) / (toolkitPageSize - 1)
      : 0;
    const toolkitItems = Array.from(portfolioSkillItems ?? [], (item, index) => ({
      item,
      secondPage: index >= toolkitPageSize,
      delay: (index % toolkitPageSize) * itemStagger,
      exitDelay: (toolkitPageSize - 1 - index) * itemStagger,
      direction: item.classList.contains("is-left") ? -1 : 1,
      progress: Number.NaN,
    }));
    const exploreWorkLink =
      hero.querySelector<HTMLAnchorElement>(".hero-actions .button-primary");
    const previousScrollButton =
      pageRoot?.querySelector<HTMLButtonElement>(".scroll-step-previous");
    const autoplayScrollButton =
      pageRoot?.querySelector<HTMLButtonElement>(".scroll-step-autoplay");
    const nextScrollButton =
      pageRoot?.querySelector<HTMLButtonElement>(".scroll-step-next");
    const introduction = hero.parentElement?.querySelector<HTMLElement>("#about");
    const introductionCopy =
      introduction?.querySelector<HTMLElement>(".introduction-copy");
    const sunrise = introduction?.querySelector<HTMLElement>(".sunrise-sun");
    const sectionTwoTransition =
      introduction?.querySelector<HTMLElement>(".section-two-transition");
    const polaroid = introduction?.querySelector<HTMLElement>(".polaroid");
    const paperCurlMap =
      introduction?.querySelector<SVGFEDisplacementMapElement>(
        "#polaroid-page-curl-map"
      );
    const introductionClouds =
      introduction?.querySelectorAll<HTMLElement>(".introduction-cloud");
    let introductionObserver: IntersectionObserver | null = null;
    let heroObserver: IntersectionObserver | null = null;
    let orbAnimationObserver: IntersectionObserver | null = null;
    let sunProgressFrame = 0;
    let sceneHidden = false;
    let introFinished = false;
    let lastPortfolioDistance = Number.NaN;
    let hasEnteredHero = false;
    let lastScrollY = window.scrollY;
    let scrollDirection = 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const sceneExitVectors = new Map<HTMLElement, { x: number; y: number }>();
    const sunTransitionScrollDistance = 0.55;
    const polaroidEntranceDelay = 0;
    const polaroidEntranceDuration = 1200;
    let polaroidProgress = 0;
    let polaroidAnimationFrame = 0;
    let polaroidStartTimeout: number | null = null;
    let polaroidAnimationStartTime = 0;
    let polaroidArrivalTime = 0;
    let polaroidEntranceScrollProgress: number | null = null;
    let polaroidArrivalScrollProgress: number | null = null;
    let portfolioZoomFocus: {
      originX: number;
      originY: number;
      centerX: number;
      centerY: number;
      width: number;
      height: number;
    } | null = null;
    let portfolioZoomViewportWidth = window.innerWidth;
    let portfolioZoomViewportHeight = window.innerHeight;
    let portfolioScrollMetricsCache: {
      sectionTop: number;
      scrollDistance: number;
      animationScrollDistance: number;
      transitionScrollDistance: number;
      mediaHoldDistance: number;
      mediaScrollDistance: number;
    } | null = null;
    let lastToolkitGridRamp = Number.NaN;
    let lastMediaSequenceProgress = Number.NaN;
    let autoplayScrollAnimationFrame = 0;
    let autoplayPauseTimeout: number | null = null;
    let isAutoplayScrollRunning = false;
    let isAutoplaySequenceActive = false;
    let isBookTransitionActive = false;
    let isBookTransitionAtPhoto = false;
    let isBookContactPhotoVisible = false;
    let isDirectContactNavigation = false;
    let isBookTransitionReversing = false;
    let bookTransitionReverseStartHandler: (() => void) | null = null;
    let bookTransitionReverseEndedHandler: (() => void) | null = null;
    let toolkitScrollMode: "idle" | "transitioning" = "idle";
    let toolkitScrollStep = 0;
    let toolkitScrollAnimationFrame = 0;
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const isVisible = Boolean(
            entry?.isIntersecting && entry.intersectionRatio >= 0.6
          );
          hero.classList.toggle("is-visible", isVisible);

          if (isVisible && !hasEnteredHero) {
            hero.classList.add("has-entered");
            field.classList.add("is-entering");
            hasEnteredHero = true;
          }
        },
        { threshold: 0.6 }
      );
      heroObserver.observe(hero);
    } else {
      hero.classList.add("is-visible");
      hero.classList.add("has-entered");
      field.classList.add("is-entering");
    }

    if (introductionCopy && "IntersectionObserver" in window) {
      introductionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
          if (entry.isIntersecting) {
            schedulePolaroidEntrance();
          } else if (
            scrollDirection > 0 &&
            polaroidProgress < 1 &&
            getIntroductionProgress() >= sunTransitionScrollDistance
          ) {
            const progress = getIntroductionProgress();
            completePolaroidEntrance(
              Math.max(0, progress - sunTransitionScrollDistance)
            );
            schedulePolaroidAnimation();
          } else {
            resetPolaroidEntrance();
          }
          scheduleSunProgress();
        },
        { threshold: 0.18 }
      );
      introductionObserver.observe(introductionCopy);
    } else {
      introductionCopy?.classList.add("is-visible");
      schedulePolaroidEntrance();
    }

    const colors = [
      "#00AFAA",
      "#63C345",
      "#FFD101",
      "#E02418",
      "#843274",
      "#002069",
    ];

    const hoverColors = [
      "#007A76",
      "#4D852D",
      "#8A7100",
      "#C52D22",
      "#843274",
      "#002069",
    ];

    const navItems = pageRoot.querySelectorAll<HTMLElement>(
      ".navbar .nav-links a, .site-menu-panel a"
    );
    const introductionLinks = pageRoot.querySelectorAll<HTMLAnchorElement>(
      '.navbar .nav-links a[href="#about"], .site-menu-panel a[href="#about"]'
    );

    const orbs: Orb[] = [];
    const elements: HTMLDivElement[] = [];

    let width = field.clientWidth;
    let height = field.clientHeight;
    let animationId = 0;
    let lastTime = 0;
    let isRunning = true;
    const heroBounds = hero.getBoundingClientRect();
    let isHeroInView =
      heroBounds.bottom > 0 && heroBounds.top < window.innerHeight;
    let isPageVisible = document.visibilityState === "visible";

    const pointer = { x: -1000, y: -1000 };
    const count = window.innerWidth < 700 ? 11 : 19;

    function getOrbScale() {
      if (window.innerWidth <= 650) {
        return Math.min(0.65, window.innerHeight / 900);
      }

      return Math.min(1, width / 1440);
    }

    function getSceneExitVector(element: HTMLElement) {
      const cachedVector = sceneExitVectors.get(element);
      if (cachedVector) return cachedVector;

      const rect = element.getBoundingClientRect();
      const exitOptions = [
        { distance: rect.right, x: -rect.right - 24, y: 0 },
        {
          distance: window.innerWidth - rect.left,
          x: window.innerWidth - rect.left + 24,
          y: 0,
        },
        { distance: rect.bottom, x: 0, y: -rect.bottom - 24 },
        {
          distance: window.innerHeight - rect.top,
          x: 0,
          y: window.innerHeight - rect.top + 24,
        },
      ];
      const nearestExit = exitOptions.reduce((nearest, option) =>
        option.distance < nearest.distance ? option : nearest
      );

      sceneExitVectors.set(element, nearestExit);
      return nearestExit;
    }

    function getIntroductionProgress(top = introduction?.getBoundingClientRect().top) {
      if (!introduction || top === undefined) return 0;

      const scrollDistance = Math.max(
        1,
        introduction.offsetHeight - window.innerHeight
      );
      return Math.min(
        1,
        Math.max(0, -top / scrollDistance)
      );
    }

    function completePolaroidEntrance(
      arrivalProgress: number,
      arrivalTime = performance.now()
    ) {
      if (polaroidStartTimeout !== null) {
        window.clearTimeout(polaroidStartTimeout);
        polaroidStartTimeout = null;
      }
      polaroidProgress = 1;
      polaroidAnimationStartTime = 0;
      polaroidArrivalTime = arrivalTime;
      polaroidEntranceScrollProgress = null;
      if (polaroidArrivalScrollProgress === null) {
        polaroidArrivalScrollProgress = arrivalProgress;
      }
    }

    function getPortfolioScrollMetrics() {
      if (!portfolioSection) return null;
      if (portfolioScrollMetricsCache) return portfolioScrollMetricsCache;

      const viewportHeight = window.innerHeight;
      const sectionTop =
        window.scrollY + portfolioSection.getBoundingClientRect().top;
      const scrollDistance = Math.max(
        1,
        portfolioSection.offsetHeight - viewportHeight
      );
      const toolkitHoldDistance = Math.min(
        viewportHeight * 4,
        Math.max(0, scrollDistance - viewportHeight)
      );
      const animationScrollDistance = Math.max(
        1,
        scrollDistance - toolkitHoldDistance
      );
      const transitionScrollDistance = Math.min(
        viewportHeight * 0.6,
        animationScrollDistance * 0.3
      );
      const mediaHoldDistance = Math.min(
        viewportHeight * 0.15,
        animationScrollDistance * 0.1
      );
      const mediaScrollDistance = Math.max(
        1,
        animationScrollDistance -
          transitionScrollDistance -
          mediaHoldDistance
      );
      portfolioScrollMetricsCache = {
        sectionTop,
        scrollDistance,
        animationScrollDistance,
        transitionScrollDistance,
        mediaHoldDistance,
        mediaScrollDistance,
      };
      return portfolioScrollMetricsCache;
    }

    function updateToolkitGrid(ramp: number, progress: number) {
      if (ramp === lastToolkitGridRamp) return;

      const hidden = progress > 0.05 ? "false" : "true";
      if (portfolioSkillsGrid?.getAttribute("aria-hidden") !== hidden) {
        portfolioSkillsGrid?.setAttribute("aria-hidden", hidden);
      }
      const travel = Math.min(window.innerWidth * 0.14, 180);
      const ease = (elapsed: number) => {
        const t = Math.min(1, Math.max(0, elapsed / itemDuration));
        return t * t * (3 - 2 * t);
      };

      for (const card of toolkitItems) {
        const enter = ease(ramp - (card.secondPage ? 0.7 : 0) - card.delay);
        const exit = card.secondPage ? 0 : ease(ramp - 0.32 - card.exitDelay);
        const next = enter * (1 - exit);
        if (next === card.progress) continue;

        const { item } = card;
        if (
          !Number.isFinite(card.progress) ||
          (card.progress > 0.05) !== (next > 0.05)
        ) {
          item.setAttribute("aria-hidden", next > 0.05 ? "false" : "true");
        }
        const offset = card.direction * travel * (exit > 0 ? exit : 1 - enter);
        item.style.opacity = String(next);
        item.style.transform = `translateX(${offset}px)`;
        card.progress = next;
      }

      // Keep the stars synchronized within a panel, including staggered entries.
      portfolioSkillsGrid?.classList.toggle(
        "show-tools",
        ramp > 0 && ramp < 0.56
      );
      portfolioSkillsGrid?.classList.toggle("show-skills", ramp > 0.7);
      lastToolkitGridRamp = ramp;
    }

    function resetPortfolioZoom() {
      portfolioStage?.classList.remove("is-zooming");
      portfolioStage?.style.removeProperty("transform");
      portfolioStage?.style.removeProperty("transform-origin");
      portfolioZoomFocus = null;
    }

    function updatePortfolioProgress() {
      const metrics = getPortfolioScrollMetrics();
      if (!metrics || !portfolioMediaCards?.length || prefersReducedMotion) {
        return;
      }

      const {
        sectionTop,
        scrollDistance,
        animationScrollDistance,
        transitionScrollDistance,
        mediaHoldDistance,
        mediaScrollDistance,
      } = metrics;
      const scrolledDistance = Math.max(0, window.scrollY - sectionTop);
      const previousDistance = lastPortfolioDistance;
      // Before the portfolio enters, scrolling only changes the introduction.
      if (scrolledDistance === lastPortfolioDistance) return;
      lastPortfolioDistance = scrolledDistance;
      const mediaProgress = Math.min(
        1,
        scrolledDistance / mediaScrollDistance
      );
      const sectionThreeProgress = Math.min(
        1,
        Math.max(
          0,
          (scrolledDistance - mediaScrollDistance - mediaHoldDistance) /
            (transitionScrollDistance * 0.8)
        )
      );
      if (previewCovered !== (sectionThreeProgress === 1)) {
        previewCovered = sectionThreeProgress === 1;
        syncPreview();
      }
      const toolkitExitRamp = Math.min(
        1,
        Math.max(
          0,
          (scrolledDistance -
            animationScrollDistance -
            window.innerHeight) /
            window.innerHeight
        )
      );
      const toolkitExitProgress =
        toolkitExitRamp * toolkitExitRamp * (3 - 2 * toolkitExitRamp);
      const toolkitGridRamp = Math.min(
        1,
        Math.max(
          0,
          (scrolledDistance -
            animationScrollDistance -
            window.innerHeight * 2) /
            (window.innerHeight * 1.6)
        )
      );
      const toolkitGridProgress =
        toolkitGridRamp * toolkitGridRamp * (3 - 2 * toolkitGridRamp);
      updateToolkitGrid(toolkitGridRamp, toolkitGridProgress);

      // Once the heading has left, only the cards move until the stage unpins.
      const gridStart = animationScrollDistance + window.innerHeight * 2;
      if (previousDistance >= gridStart && scrolledDistance >= gridStart) {
        if ((previousDistance > scrollDistance) !== (scrolledDistance > scrollDistance)) {
          portfolioStage?.style.setProperty(
            "z-index",
            scrolledDistance > scrollDistance ? "0" : "5"
          );
        }
        return;
      }
      const easedZoomProgress =
        sectionThreeProgress *
        sectionThreeProgress *
        (3 - 2 * sectionThreeProgress);
      const spaceTransitionProgress = Math.min(
        1,
        Math.max(0, (easedZoomProgress - 0.55) / 0.45)
      );
      const easedSpaceTransitionProgress =
        spaceTransitionProgress *
        spaceTransitionProgress *
        (3 - 2 * spaceTransitionProgress);
      const getToolkitTextProgress = (
        progressValue: number,
        start: number,
        end: number
      ) => {
        const progress = Math.min(
          1,
          Math.max(
            0,
            (progressValue - start) / (end - start)
          )
        );
        return progress * progress * (3 - 2 * progress);
      };
      const toolkitTextRevealStart =
        animationScrollDistance + window.innerHeight * 0.16;
      const toolkitHeadingProgress = getToolkitTextProgress(
        scrolledDistance,
        toolkitTextRevealStart,
        toolkitTextRevealStart + window.innerHeight * 0.18
      );
      portfolioMediaFinalContent?.style.setProperty(
        "opacity",
        String(1 - toolkitExitProgress)
      );
      portfolioMediaFinalPage?.style.setProperty(
        "--space-transition-opacity",
        String(easedSpaceTransitionProgress)
      );
      portfolioMediaFinalContent?.style.setProperty(
        "--toolkit-kicker-progress",
        String(
          getToolkitTextProgress(
            scrolledDistance,
            toolkitTextRevealStart - window.innerHeight * 0.04,
            toolkitTextRevealStart + window.innerHeight * 0.1
          )
        )
      );
      portfolioMediaFinalContent?.style.setProperty(
        "--toolkit-heading-progress",
        String(toolkitHeadingProgress)
      );
      portfolioMediaFinalContent?.style.setProperty(
        "--toolkit-description-progress",
        String(
          getToolkitTextProgress(
            scrolledDistance,
            toolkitTextRevealStart + window.innerHeight * 0.04,
            toolkitTextRevealStart + window.innerHeight * 0.2
          )
        )
      );
      const sequenceProgress = mediaProgress * portfolioMediaCards.length;
      if (sequenceProgress !== lastMediaSequenceProgress) {
        const activeIndex = Math.min(
          portfolioMediaCards.length - 1,
          Math.max(0, Math.ceil(sequenceProgress) - 1)
        );
        if (portfolioMediaCount) {
          portfolioMediaCount.textContent = String(activeIndex + 1).padStart(
            2,
            "0"
          );
        }
        portfolioMediaCards.forEach((card, index) => {
          const itemProgress = sequenceProgress - index;
          card.classList.toggle("is-selected", index === activeIndex);
          let x = 120;
          let y = 0;
          let z = -420;
          let scale = 0.84;
          let opacity = 0;
          let rotateY = -26;
          let rotateZ = -2;

          if (itemProgress < 0) {
            const distanceAhead = Math.min(-itemProgress, 6);
            x += distanceAhead * 8;
            z -= distanceAhead * 50;
          } else if (itemProgress <= 1) {
            const eased =
              itemProgress * itemProgress * (3 - 2 * itemProgress);
            x = 120 * (1 - eased);
            y = Math.sin(itemProgress * Math.PI) * -12;
            z = -420 * (1 - eased);
            scale = 0.84 + eased * 0.16;
            opacity = eased;
            rotateY = -26 * (1 - eased);
            rotateZ = -2 * (1 - eased);
          } else if (itemProgress < 2) {
            const exitProgress = itemProgress - 1;
            x = -26 * exitProgress;
            y = -4 * exitProgress;
            z = -220 * exitProgress;
            scale = 1 - 0.12 * exitProgress;
            opacity = 1 - 0.35 * exitProgress;
            rotateY = 12 * exitProgress;
            rotateZ = 2 * exitProgress;
          } else {
            const stackDepth = Math.min(
              Math.floor(itemProgress) - 2,
              6
            );
            x = -26 - stackDepth * 6;
            y = -4;
            z = -220 - stackDepth * 70;
            scale = 0.88 - stackDepth * 0.018;
            opacity = 0.65 * Math.pow(0.84, stackDepth);
            rotateY = 12;
            rotateZ = 2;
          }

          card.style.setProperty("--media-x", `${x}%`);
          card.style.setProperty("--media-y", `${y}px`);
          card.style.setProperty("--media-z", `${z}px`);
          card.style.setProperty("--media-scale", String(scale));
          card.style.setProperty("--media-opacity", String(opacity));
          card.style.setProperty("--media-rotate-y", `${rotateY}deg`);
          card.style.setProperty("--media-rotate-z", `${rotateZ}deg`);
          card.style.zIndex = String(index + 1);
        });
        lastMediaSequenceProgress = sequenceProgress;
      }

      const viewportChanged =
        portfolioZoomViewportWidth !== window.innerWidth ||
        portfolioZoomViewportHeight !== window.innerHeight;
      if (viewportChanged) {
        resetPortfolioZoom();
        portfolioZoomViewportWidth = window.innerWidth;
        portfolioZoomViewportHeight = window.innerHeight;
      }

      portfolioStage?.style.setProperty(
        "z-index",
        scrolledDistance > scrollDistance ? "0" : "5"
      );

      if (sectionThreeProgress <= 0) {
        resetPortfolioZoom();
        portfolioMediaStage?.style.setProperty("z-index", "1");
        return;
      }

      portfolioMediaStage?.style.setProperty("z-index", "6");
      if (!portfolioZoomFocus && portfolioStage && portfolioMediaFinalPage) {
        resetPortfolioZoom();
        const stageRect = portfolioStage.getBoundingClientRect();
        const finalPageRect = portfolioMediaFinalPage.getBoundingClientRect();
        portfolioZoomFocus = {
          originX:
            finalPageRect.left + finalPageRect.width / 2 - stageRect.left,
          originY:
            finalPageRect.top + finalPageRect.height / 2 - stageRect.top,
          centerX: finalPageRect.left + finalPageRect.width / 2,
          centerY: finalPageRect.top + finalPageRect.height / 2,
          width: finalPageRect.width,
          height: finalPageRect.height,
        };
      }

      if (!portfolioZoomFocus || !portfolioStage) return;

      const zoomCoverScale =
        Math.max(
          portfolioZoomFocus.centerX / (portfolioZoomFocus.width / 2),
          (window.innerWidth - portfolioZoomFocus.centerX) /
            (portfolioZoomFocus.width / 2),
          portfolioZoomFocus.centerY / (portfolioZoomFocus.height / 2),
          (window.innerHeight - portfolioZoomFocus.centerY) /
            (portfolioZoomFocus.height / 2)
        ) * 1.08;
      portfolioMediaFinalPage?.style.setProperty(
        "--toolkit-overlay-width",
        `${window.innerWidth * 0.86}px`
      );
      portfolioMediaFinalPage?.style.setProperty(
        "--toolkit-overlay-scale",
        String(1 / zoomCoverScale)
      );
      portfolioMediaFinalPage?.style.setProperty(
        "--toolkit-overlay-offset-x",
        `${(window.innerWidth / 2 - portfolioZoomFocus.centerX) / zoomCoverScale}px`
      );
      portfolioMediaFinalPage?.style.setProperty(
        "--toolkit-overlay-offset-y",
        `${(window.innerHeight / 2 - portfolioZoomFocus.centerY) / zoomCoverScale}px`
      );
      portfolioMediaFinalContent?.style.setProperty(
        "--toolkit-exit-offset-y",
        `${(-window.innerHeight * toolkitExitProgress) / zoomCoverScale}px`
      );
      const perspectiveDistance = 1200;
      const zoomDepth = 720 * easedZoomProgress;
      const targetZoomScale =
        1 + (zoomCoverScale - 1) * easedZoomProgress;
      const zoomScale =
        targetZoomScale *
        ((perspectiveDistance - zoomDepth) / perspectiveDistance);
      // A direct transform avoids invalidating inherited styles on every card.
      const tilt = Math.sin(easedZoomProgress * Math.PI);
      portfolioStage.style.transformOrigin =
        `${portfolioZoomFocus.originX}px ${portfolioZoomFocus.originY}px`;
      portfolioStage.style.transform =
        `perspective(1200px) translateZ(${zoomDepth}px) ` +
        `rotateY(${tilt * -8}deg) rotateZ(${tilt * -1.5}deg) scale(${zoomScale})`;
      portfolioStage.classList.add("is-zooming");
    }

    function updateSunProgress() {
      if (!introduction) return;
      if (
        introFinished &&
        portfolioScrollMetricsCache &&
        window.scrollY >= portfolioScrollMetricsCache.sectionTop
      ) return;

      const sectionTop = introduction.getBoundingClientRect().top;
      const progress = getIntroductionProgress(sectionTop);
      const currentTime = performance.now();
      if (
        polaroidProgress < 1 &&
        polaroidAnimationStartTime > 0 &&
        polaroidEntranceScrollProgress !== null &&
        currentTime - polaroidAnimationStartTime <
          polaroidEntranceDuration &&
        progress >=
          polaroidEntranceScrollProgress + sunTransitionScrollDistance
      ) {
        completePolaroidEntrance(
          polaroidEntranceScrollProgress,
          currentTime
        );
      }

      if (!introductionCopy || !sunrise || prefersReducedMotion) return;

      const sunStartProgress =
        polaroidArrivalScrollProgress ?? 0;
      const sunTransitionScrollRange = Math.min(
        sunTransitionScrollDistance,
        Math.max(0.0001, 1 - sunStartProgress)
      );
      const sunProgress = Math.min(
        1,
        Math.max(
          0,
          polaroidArrivalScrollProgress === null
            ? 0
            : (progress - sunStartProgress) /
                sunTransitionScrollRange
        )
      );
      const approachProgress = Math.pow(sunProgress, 1.6);
      const radius = (sunrise.offsetWidth || 260) / 2;
      const sunCoverageScale =
        Math.hypot(window.innerWidth / 2, window.innerHeight * 0.72) /
        radius;
      const maxScale = sunCoverageScale * 1.15;
      const scale = 0.38 + (maxScale - 0.38) * approachProgress;
      const sunCoverageProgress = Math.pow(
        (sunCoverageScale - 0.38) / (maxScale - 0.38),
        1 / 1.6
      );
      const orangeWashEndProgress =
        sunCoverageProgress + (1 - sunCoverageProgress) * 0.55;
      const orangeWash = Math.min(
        1,
        Math.max(
          0,
          (sunProgress - sunCoverageProgress) /
            (orangeWashEndProgress - sunCoverageProgress)
        )
      );
      const sectionTwoTransitionProgress = Math.min(
        1,
        Math.max(
          0,
          (sunProgress - orangeWashEndProgress) /
            (1 - orangeWashEndProgress)
        )
      );
      const easedSectionTwoTransitionProgress =
        sectionTwoTransitionProgress *
        sectionTwoTransitionProgress *
        sectionTwoTransitionProgress *
        (sectionTwoTransitionProgress *
          (sectionTwoTransitionProgress * 6 - 15) +
          10);
      const hasEnteredPortfolio = Boolean(
        portfolioSection &&
          portfolioSection.getBoundingClientRect().top <= 1
      );
      introFinished = hasEnteredPortfolio;
      portfolioSection?.style.setProperty(
        "--portfolio-section-background",
        sunProgress >= sunCoverageProgress || hasEnteredPortfolio
          ? "#ff8b32"
          : "#e0f2fe"
      );
      const sunCopyExitProgress = Math.min(
        1,
        Math.max(0, (sunProgress - 0.3) / 0.25)
      );
      const heroReturnExitProgress =
        scrollDirection < 0 && sectionTop > 0
          ? Math.min(1, sectionTop / Math.max(1, window.innerHeight * 0.45))
          : 0;
      const copyExitProgress = Math.max(
        sunCopyExitProgress,
        heroReturnExitProgress,
        hasEnteredPortfolio ? 1 : 0
      );
      const sceneOpacity = 1 - copyExitProgress;
      sunrise.style.transform = `translate(-50%, -50%) scale(${scale})`;
      sunrise.style.opacity = hasEnteredPortfolio ? "0" : "1";
      sectionTwoTransition?.style.setProperty(
        "--section-two-transition-opacity",
        String(
          hasEnteredPortfolio ? 0 : easedSectionTwoTransitionProgress
        )
      );
      sectionTwoTransition?.style.setProperty(
        "--section-two-transition-offset",
        `${(1 - easedSectionTwoTransitionProgress) * 32}px`
      );
      sunrise.parentElement?.style.setProperty(
        "--sun-wash-opacity",
        String(orangeWash)
      );

      if (copyExitProgress > 0) {
        introductionCopy.classList.add("is-exiting");
        introductionCopy.style.opacity = String(1 - copyExitProgress);
        introductionCopy.style.transform =
          heroReturnExitProgress > sunCopyExitProgress
            ? "translateY(0)"
            : `translate(${-48 * copyExitProgress}px, ${-16 * copyExitProgress}px)`;
      } else {
        introductionCopy.classList.remove("is-exiting");
        introductionCopy.style.removeProperty("opacity");
        introductionCopy.style.removeProperty("transform");
      }

      // The sun keeps zooming after the copy, clouds and photo have faded.
      // Avoid running the SVG displacement filter while the photo is invisible.
      if (sceneOpacity === 0) {
        if (!sceneHidden) {
          polaroid?.style.setProperty("--polaroid-opacity", "0");
          introductionClouds?.forEach((cloud) => {
            cloud.style.opacity = "0";
          });
          sceneHidden = true;
        }
        return;
      }
      if (sceneHidden) {
        sceneHidden = false;
        if (introductionCopy.classList.contains("is-visible")) {
          schedulePolaroidAnimation();
        }
      }

      const flagTime = currentTime / 1000;
      const flagMotion =
        polaroidArrivalTime > 0
          ? Math.min(1, (currentTime - polaroidArrivalTime) / 900)
          : 0;
      const flagSway = Math.sin(flagTime * 1.5);
      const flagRipple = Math.sin(flagTime * 3.2 + 0.8);
      const flagFlutter = Math.sin(flagTime * 4.7 + 1.4);
      const windEnvelope = Math.sin(Math.PI * polaroidProgress);
      const windSway =
        Math.sin(polaroidProgress * Math.PI * 4) * windEnvelope;
      const windWave =
        Math.sin(polaroidProgress * Math.PI * 7 + 0.6) * windEnvelope;
      const windFlutter =
        Math.sin(polaroidProgress * Math.PI * 6 + 0.4) * windEnvelope;

      if (polaroid && !prefersReducedMotion) {
        const distanceRemaining = 1 - polaroidProgress;
        const horizontalMotionScale = window.innerWidth <= 650 ? 0.75 : 1;
        const polaroidX =
          distanceRemaining * -110 +
          windSway * 95 +
          windWave * 30 +
          flagMotion * (flagSway * 3 + flagRipple * 1.5);
        const polaroidY =
          distanceRemaining * 120 +
          windFlutter * 16 +
          flagMotion * flagFlutter * 4;

        polaroid.style.setProperty(
          "--polaroid-x",
          `${polaroidX * horizontalMotionScale}px`
        );
        polaroid.style.setProperty("--polaroid-y", `${polaroidY}px`);
        polaroid.style.setProperty(
          "--polaroid-z",
          `${distanceRemaining * -760}px`
        );
        polaroid.style.setProperty(
          "--polaroid-scale",
          String(0.22 + polaroidProgress * 0.78)
        );
        polaroid.style.setProperty(
          "--polaroid-blur",
          `${distanceRemaining * 5}px`
        );
      }

      const sceneMotionProgress =
        heroReturnExitProgress > sunCopyExitProgress ? 0 : copyExitProgress;
      const flagBend =
        flagMotion *
        sceneOpacity *
        (0.24 + 0.26 * (0.5 + 0.5 * flagRipple));
      const paperBend = Math.max(
        windEnvelope,
        copyExitProgress,
        flagBend
      );
      const polaroidRotateX =
        windFlutter * 42 +
        copyExitProgress * 16 +
        flagMotion *
          sceneOpacity *
          (flagFlutter * 11 + flagRipple * 3);
      const polaroidRotateY =
        windSway * 54 +
        copyExitProgress * 22 +
        flagMotion * sceneOpacity * (flagSway * 14 + flagRipple * 4);
      const polaroidRotateZ =
        windFlutter * 16 +
        copyExitProgress * 16 +
        flagMotion * sceneOpacity * flagSway * 2.5;
      const exitSway =
        Math.sin(sceneMotionProgress * Math.PI * 3) *
        Math.sin(Math.PI * sceneMotionProgress) *
        48;

      polaroid?.style.setProperty(
        "--polaroid-opacity",
        String(polaroidProgress * sceneOpacity)
      );
      polaroid?.style.setProperty(
        "--polaroid-bend",
        String(paperBend)
      );
      const curlScale = String(paperBend * 60);
      if (paperCurlMap && paperCurlMap.getAttribute("scale") !== curlScale) {
        paperCurlMap.setAttribute("scale", curlScale);
      }
      polaroid?.style.setProperty(
        "--polaroid-rotate-x",
        `${polaroidRotateX}deg`
      );
      polaroid?.style.setProperty(
        "--polaroid-rotate-y",
        `${polaroidRotateY}deg`
      );
      polaroid?.style.setProperty(
        "--polaroid-rotate-z",
        `${polaroidRotateZ}deg`
      );
      if (polaroid) {
        const exitVector =
          sceneMotionProgress > 0
            ? getSceneExitVector(polaroid)
            : { x: 0, y: 0 };
        polaroid.style.setProperty(
          "--polaroid-exit-x",
          `${exitVector.x * sceneMotionProgress + exitSway}px`
        );
        polaroid.style.setProperty(
          "--polaroid-exit-y",
          `${exitVector.y * sceneMotionProgress}px`
        );
      }
      introductionClouds?.forEach((cloud) => {
        cloud.style.opacity = String(0.9 * sceneOpacity);
        const exitVector =
          sceneMotionProgress > 0
            ? getSceneExitVector(cloud)
            : { x: 0, y: 0 };
        cloud.style.setProperty(
          "--cloud-exit-x",
          `${exitVector.x * sceneMotionProgress}px`
        );
        cloud.style.setProperty(
          "--cloud-exit-y",
          `${exitVector.y * sceneMotionProgress}px`
        );
      });
    }

    function scheduleSunProgress() {
      if (sunProgressFrame || prefersReducedMotion) return;

      sunProgressFrame = requestAnimationFrame(() => {
        sunProgressFrame = 0;
        updateSunProgress();
      });
    }

    function schedulePolaroidAnimation() {
      if (
        polaroidAnimationFrame ||
        (!polaroidAnimationStartTime && polaroidProgress < 1)
      ) {
        return;
      }

      polaroidAnimationFrame = requestAnimationFrame((time) => {
        polaroidAnimationFrame = 0;
        if (polaroidAnimationStartTime) {
          polaroidProgress = Math.min(
            1,
            (time - polaroidAnimationStartTime) / polaroidEntranceDuration
          );
          if (polaroidProgress >= 1) {
            polaroidAnimationStartTime = 0;
            polaroidArrivalTime = time;
            if (polaroidArrivalScrollProgress === null) {
              polaroidArrivalScrollProgress = getIntroductionProgress();
            }
            polaroidEntranceScrollProgress = null;
          }
        }

        scheduleSunProgress();
        if (
          polaroidProgress < 1 ||
          (!sceneHidden && introductionCopy?.classList.contains("is-visible"))
        ) {
          schedulePolaroidAnimation();
        }
      });
    }

    function schedulePolaroidEntrance() {
      if (
        prefersReducedMotion ||
        !introductionCopy ||
        polaroidProgress >= 1 ||
        polaroidAnimationStartTime ||
        polaroidStartTimeout !== null
      ) {
        return;
      }

      polaroidStartTimeout = window.setTimeout(() => {
        polaroidStartTimeout = null;
        if (!introductionCopy.classList.contains("is-visible")) return;

        polaroidEntranceScrollProgress = getIntroductionProgress();
        polaroidAnimationStartTime = performance.now();
        schedulePolaroidAnimation();
      }, polaroidEntranceDelay);
    }

    function resetPolaroidEntrance() {
      if (polaroidStartTimeout !== null) {
        window.clearTimeout(polaroidStartTimeout);
        polaroidStartTimeout = null;
      }
      if (polaroidAnimationFrame) {
        cancelAnimationFrame(polaroidAnimationFrame);
        polaroidAnimationFrame = 0;
      }

      polaroidAnimationStartTime = 0;
      polaroidArrivalTime = 0;
      polaroidEntranceScrollProgress = null;
      polaroidProgress = 0;
      scheduleSunProgress();
    }

    function handleScroll() {
      const currentScrollY = window.scrollY;
      if (isBookTransitionActive) {
        const wallBottomStop = getAchievementWallBottomStop();
        const hideThreshold = Math.max(24, window.innerHeight * 0.06);
        if (
          wallBottomStop === null ||
          Math.abs(currentScrollY - wallBottomStop) > hideThreshold
        ) {
          stopBookTransitionVideo();
        }
      }
      if (
        achievementWall?.classList.contains(
          "is-achievement-wall-checkpoint"
        )
      ) {
        if (!isAtAchievementWallBottomStop()) {
          clearAchievementWallCheckpoint();
        }
      }

      if (currentScrollY !== lastScrollY) {
        scrollDirection = currentScrollY < lastScrollY ? -1 : 1;
        lastScrollY = currentScrollY;
      }

      if (window.scrollY <= 1) field!.classList.remove("is-hidden");
      if (toolkitScrollMode === "idle" && toolkitScrollStep > 0) {
        const stops = getToolkitScrollStops();
        if (
          stops &&
          (window.scrollY < stops.entryStart - window.innerHeight * 0.2 ||
            window.scrollY > stops.exitEnd + window.innerHeight * 0.2)
        ) {
          toolkitScrollStep = 0;
        }
      }
      updateScrollStepControls();
      updatePortfolioProgress();
      scheduleSunProgress();
    }

    function getToolkitScrollStops() {
      const metrics = getPortfolioScrollMetrics();
      if (!metrics) return null;
      const viewportHeight = window.innerHeight;
      const { sectionTop, scrollDistance, animationScrollDistance } = metrics;
      const gridStart =
        sectionTop + animationScrollDistance + viewportHeight * 2;
      const getGridRampPosition = (progress: number) =>
        gridStart + viewportHeight * 1.6 * progress;
      const entryStart = sectionTop + animationScrollDistance;
      const toolsPage = getGridRampPosition(0.27);
      const toolsClosed = getGridRampPosition(0.63);
      const skillsPage = getGridRampPosition(0.98);
      const exitEnd = Math.min(
        document.documentElement.scrollHeight - viewportHeight,
        sectionTop + scrollDistance + viewportHeight * 0.55
      );

      return { entryStart, toolsPage, toolsClosed, skillsPage, exitEnd };
    }

    function getAutoplayScrollStops() {
      const stops: {
        top: number;
        pauseMs: number;
      }[] = [];
      const viewportHeight = window.innerHeight;
      const getElementTop = (element: HTMLElement) =>
        window.scrollY + element.getBoundingClientRect().top;

      if (introduction) {
        const introScrollDistance = Math.max(
          0,
          introduction.offsetHeight - viewportHeight
        );
        stops.push({
          top: getElementTop(introduction) + introScrollDistance * 0.1,
          pauseMs: 6500,
        });
      }

      const metrics = getPortfolioScrollMetrics();
      if (metrics && portfolioMediaCards?.length) {
        portfolioMediaCards.forEach((_, index) => {
          stops.push({
            top:
              metrics.sectionTop +
              (metrics.mediaScrollDistance * (index + 0.99)) /
                portfolioMediaCards.length,
            pauseMs: 6000,
          });
        });

        const toolkitStops = getToolkitScrollStops();
        if (toolkitStops) {
          stops.push(
            { top: toolkitStops.entryStart, pauseMs: 2000 },
            {
              top: toolkitStops.entryStart + viewportHeight * 0.42,
              pauseMs: 6500,
            },
            { top: toolkitStops.toolsPage, pauseMs: 7000 },
            { top: toolkitStops.skillsPage, pauseMs: 7000 }
          );
        }
      }

      if (achievementCopy) {
        stops.push({
          top:
            getElementTop(achievementCopy) +
            (achievementCopy.offsetHeight - viewportHeight) / 2,
          pauseMs: 6500,
        });
      }

      if (achievementWall) {
        const photoCheckpointStop = getAchievementPhotoCheckpointStop();
        const wallBottomStop =
          getElementTop(achievementWall) +
          achievementWall.offsetHeight -
          viewportHeight;
        if (photoCheckpointStop !== null) {
          stops.push({
            top: photoCheckpointStop,
            pauseMs: 6500,
          });
        }
        if (
          photoCheckpointStop !== null &&
          wallBottomStop - photoCheckpointStop > 1
        ) {
          stops.push({ top: wallBottomStop, pauseMs: 6500 });
        }
      }

      stops.push({
        top: Math.max(
          0,
          document.documentElement.scrollHeight - viewportHeight
        ),
        pauseMs: 5000,
      });

      return stops.sort((first, second) => first.top - second.top);
    }

    function getAchievementPhotoCheckpointStop() {
      if (!achievementWall) return null;

      const wallTop =
        window.scrollY + achievementWall.getBoundingClientRect().top;
      const wallRect = achievementWall.getBoundingClientRect();
      const frameBounds = Array.from(
        achievementWall.querySelectorAll<HTMLElement>(
          ".achievement-clock, .achievement-frame-photo, .achievement-frame-hit-area"
        ),
        (element) => {
          const rect = element.getBoundingClientRect();
          return {
            top: rect.top - wallRect.top,
            bottom: rect.bottom - wallRect.top,
          };
        }
      );
      if (frameBounds.length === 0) return null;

      const frameTop = Math.min(...frameBounds.map((bounds) => bounds.top));
      const frameBottom = Math.max(
        ...frameBounds.map((bounds) => bounds.bottom)
      );
      const wallBottomStop =
        wallTop + achievementWall.offsetHeight - window.innerHeight;
      return Math.min(
        wallTop + (frameTop + frameBottom - window.innerHeight) / 2,
        wallBottomStop
      );
    }

    function getNavigationStops() {
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const stops = [
        0,
        ...getAutoplayScrollStops().map((stop) =>
          Math.min(maxScrollY, Math.max(0, stop.top))
        ),
        maxScrollY,
      ].sort((first, second) => first - second);

      return stops.filter(
        (stop, index) => index === 0 || stop - stops[index - 1] > 1
      );
    }

    function getAchievementWallBottomStop() {
      if (!achievementWall) return null;

      const wallTop =
        window.scrollY + achievementWall.getBoundingClientRect().top;
      return wallTop + achievementWall.offsetHeight - window.innerHeight;
    }

    function isAtAchievementWallBottomStop() {
      const wallBottomStop = getAchievementWallBottomStop();
      if (wallBottomStop === null) return false;

      const threshold = Math.min(
        64,
        Math.max(24, window.innerHeight * 0.06)
      );
      return Math.abs(window.scrollY - wallBottomStop) <= threshold;
    }

    function updateScrollStepControls() {
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (previousScrollButton) {
        previousScrollButton.disabled =
          isBookTransitionReversing || window.scrollY <= 1;
      }
      if (nextScrollButton) {
        nextScrollButton.disabled =
          (isBookTransitionActive &&
            (!isBookTransitionAtPhoto || isBookContactPhotoVisible)) ||
          isBookTransitionReversing ||
          (window.scrollY >= maxScrollY - 1 &&
            !isAtAchievementWallBottomStop());
      }
    }

    function showBookContactPhoto() {
      const contactPhoto = bookContactPhotoRef.current;
      if (!contactPhoto || !isBookTransitionAtPhoto) return;

      contactPhoto.classList.remove("is-hidden");
      achievementWall?.classList.add("is-book-contact-photo-visible");
      isBookContactPhotoVisible = true;
      updateScrollStepControls();
    }

    function hideBookContactPhoto() {
      bookContactPhotoRef.current?.classList.add("is-hidden");
      achievementWall?.classList.remove("is-book-contact-photo-visible");
      isBookContactPhotoVisible = false;
    }

    function showBookTransitionPhoto() {
      if (!isBookContactPhotoVisible) return;

      hideBookContactPhoto();
      updateScrollStepControls();
    }

    function clearBookTransitionReverseListeners() {
      const reverseVideo = bookTransitionReverseVideoRef.current;
      if (!reverseVideo) return;

      if (bookTransitionReverseStartHandler) {
        reverseVideo.removeEventListener(
          "loadedmetadata",
          bookTransitionReverseStartHandler
        );
        bookTransitionReverseStartHandler = null;
      }
      if (bookTransitionReverseEndedHandler) {
        reverseVideo.removeEventListener(
          "ended",
          bookTransitionReverseEndedHandler
        );
        bookTransitionReverseEndedHandler = null;
      }
    }

    function stopBookTransitionVideo() {
      if (!isBookTransitionActive) return;

      clearBookTransitionReverseListeners();
      isBookTransitionReversing = false;
      isBookTransitionActive = false;
      isBookTransitionAtPhoto = false;
      isDirectContactNavigation = false;
      hideBookContactPhoto();
      achievementWall?.classList.remove("is-book-transition-active");
      achievementWall?.classList.remove("is-achievement-wall-checkpoint");
      bookTransitionVideoRef.current?.pause();
      bookTransitionReverseVideoRef.current?.pause();
      bookTransitionVideoRef.current?.classList.remove("is-hidden");
      bookTransitionReverseVideoRef.current?.classList.add("is-hidden");
      bookTransitionPhotoRef.current?.classList.add("is-hidden");
      updateScrollStepControls();
    }

    function showAchievementWallCheckpoint() {
      const video = bookTransitionVideoRef.current;
      const reverseVideo = bookTransitionReverseVideoRef.current;
      if (!video || !achievementWall) return;

      window.history.replaceState(null, "", "#achievement");
      clearBookTransitionReverseListeners();
      isBookTransitionReversing = false;
      isBookTransitionActive = false;
      isBookTransitionAtPhoto = false;
      isDirectContactNavigation = false;
      hideBookContactPhoto();
      achievementWall.classList.remove("is-book-transition-active");
      achievementWall.classList.add("is-achievement-wall-checkpoint");
      video.pause();
      video.currentTime = 0;
      video.classList.add("is-hidden");
      reverseVideo?.pause();
      reverseVideo?.classList.add("is-hidden");
      bookTransitionPhotoRef.current?.classList.add("is-hidden");
      const checkpointStop = getAchievementWallBottomStop();
      if (checkpointStop !== null) {
        window.scrollTo({ top: checkpointStop, behavior: "instant" });
      }
      updateScrollStepControls();
    }

    function clearAchievementWallCheckpoint() {
      achievementWall?.classList.remove("is-achievement-wall-checkpoint");
      bookTransitionPhotoRef.current?.classList.add("is-hidden");
      hideBookContactPhoto();
    }

    function reverseBookTransitionVideo(fromContactDestination = false) {
      const video = bookTransitionVideoRef.current;
      const reverseVideo = bookTransitionReverseVideoRef.current;
      if (!video || !reverseVideo || isBookTransitionReversing) return;

      const startingTime = video.currentTime;
      if (!fromContactDestination && startingTime <= 0.02) {
        showAchievementWallCheckpoint();
        return;
      }

      isDirectContactNavigation = false;
      clearBookTransitionReverseListeners();
      isBookTransitionAtPhoto = false;
      hideBookContactPhoto();
      video.pause();
      video.classList.add("is-hidden");
      reverseVideo.pause();
      reverseVideo.classList.remove("is-hidden");
      bookTransitionPhotoRef.current?.classList.add("is-hidden");
      achievementWall?.classList.remove("is-achievement-wall-checkpoint");
      achievementWall?.classList.add("is-book-transition-active");
      isBookTransitionActive = true;
      isBookTransitionReversing = true;
      updateScrollStepControls();
      const reverseStartTime = fromContactDestination
        ? 0
        : Math.max(0, video.duration - startingTime);
      const handleReverseEnded = () => {
        showAchievementWallCheckpoint();
      };
      bookTransitionReverseEndedHandler = handleReverseEnded;
      reverseVideo.addEventListener("ended", handleReverseEnded, {
        once: true,
      });

      const startReversePlayback = () => {
        bookTransitionReverseStartHandler = null;
        if (!isBookTransitionReversing) return;

        reverseVideo.currentTime = Math.min(
          reverseStartTime,
          reverseVideo.duration
        );
        void reverseVideo.play().catch((error: unknown) => {
          if (
            error instanceof DOMException &&
            (error.name === "NotAllowedError" || error.name === "AbortError")
          ) {
            return;
          }
          console.error("Could not play the reversed book transition video.", error);
        });
      };

      if (reverseVideo.readyState >= HTMLMediaElement.HAVE_METADATA) {
        startReversePlayback();
      } else {
        bookTransitionReverseStartHandler = startReversePlayback;
        reverseVideo.addEventListener(
          "loadedmetadata",
          startReversePlayback,
          { once: true }
        );
        reverseVideo.load();
      }
    }

    function playBookTransitionVideo() {
      const video = bookTransitionVideoRef.current;
      if (!achievementWall || !video) return;

      clearBookTransitionReverseListeners();
      isBookTransitionAtPhoto = false;
      hideBookContactPhoto();
      isBookTransitionReversing = false;
      isDirectContactNavigation = false;
      bookTransitionReverseVideoRef.current?.pause();
      bookTransitionReverseVideoRef.current?.classList.add("is-hidden");
      isBookTransitionActive = true;
      achievementWall.classList.add("is-book-transition-active");
      achievementWall.classList.remove("is-achievement-wall-checkpoint");
      updateScrollStepControls();
      if (video.ended) video.currentTime = 0;
      video.classList.remove("is-hidden");
      bookTransitionPhotoRef.current?.classList.add("is-hidden");

      const handleVideoEnded = () => {
        video.classList.add("is-hidden");
        bookTransitionPhotoRef.current?.classList.remove("is-hidden");
        isBookTransitionAtPhoto = true;
        updateScrollStepControls();
        if (isAutoplayScrollRunning) {
          showBookContactPhoto();
          stopAutoplayScroll();
        }
      };

      video.addEventListener("ended", handleVideoEnded, { once: true });

      void video.play().catch((error: unknown) => {
        if (
          error instanceof DOMException &&
          (error.name === "NotAllowedError" || error.name === "AbortError")
        ) {
          return;
        }
        console.error("Could not play the book transition video.", error);
      });
    }

    function animateToolkitScrollTo(targetY: number, completedStep: number) {
      if (toolkitScrollAnimationFrame) {
        cancelAnimationFrame(toolkitScrollAnimationFrame);
      }

      const startY = window.scrollY;
      const distance = targetY - startY;
      if (Math.abs(distance) < 1) {
        toolkitScrollStep = completedStep;
        toolkitScrollMode = "idle";
        toolkitScrollAnimationFrame = 0;
        return;
      }

      toolkitScrollMode = "transitioning";
      const duration = Math.min(
        2800,
        Math.max(1800, (Math.abs(distance) / window.innerHeight) * 650)
      );
      const startedAt = performance.now();

      function step(time: number) {
        const progress = Math.min(1, (time - startedAt) / duration);
        const easedProgress =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo({
          top: startY + distance * easedProgress,
          behavior: "instant",
        });

        if (progress < 1) {
          toolkitScrollAnimationFrame = requestAnimationFrame(step);
        } else {
          window.scrollTo({ top: targetY, behavior: "instant" });
          toolkitScrollAnimationFrame = 0;
          toolkitScrollStep = completedStep;
          toolkitScrollMode = "idle";
        }
      }

      toolkitScrollAnimationFrame = requestAnimationFrame(step);
    }

    function scrollToSkills() {
      const stops = getToolkitScrollStops();
      if (!stops) return;

      stopAutoplayScroll();
      toolkitScrollStep = 0;
      animateToolkitScrollTo(
        stops.entryStart + window.innerHeight * 0.34,
        0
      );
      window.history.replaceState(null, "", "#skill");
    }

    function preventManualScroll(event: WheelEvent | TouchEvent) {
      if (event.cancelable) event.preventDefault();
    }

    function preventManualScrollByKeyboard(event: KeyboardEvent) {
      if (
        ![
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.matches("input, textarea, select") ||
          (event.key === " " && target.closest("button, [role='button']")))
      ) {
        return;
      }

      event.preventDefault();
    }

    function stopAutoplayScroll() {
      if (!isAutoplayScrollRunning) return;

      isAutoplayScrollRunning = false;
      if (isAutoplaySequenceActive) {
        isAutoplaySequenceActive = false;
        updateAutoplayControl();
      }
      if (autoplayScrollAnimationFrame) {
        cancelAnimationFrame(autoplayScrollAnimationFrame);
        autoplayScrollAnimationFrame = 0;
      }
      if (autoplayPauseTimeout !== null) {
        window.clearTimeout(autoplayPauseTimeout);
        autoplayPauseTimeout = null;
      }
    }

    function updateAutoplayControl() {
      if (!autoplayScrollButton) return;

      const label = isAutoplaySequenceActive
        ? autoplayLabelsRef.current.pause
        : autoplayLabelsRef.current.play;
      autoplayScrollButton.classList.toggle(
        "is-playing",
        isAutoplaySequenceActive
      );
      autoplayScrollButton.setAttribute(
        "aria-pressed",
        String(isAutoplaySequenceActive)
      );
      autoplayScrollButton.setAttribute("aria-label", label);
      autoplayScrollButton.title = label;
    }

    function toggleAutoplayScroll(event: MouseEvent) {
      event.preventDefault();
      if (isAutoplaySequenceActive) {
        stopAutoplayScroll();
      } else {
        startAutoplayScroll(event);
      }
    }

    function stopAutoplayOnPointerOrTouch(event: Event) {
      if (
        event.target instanceof Node &&
        autoplayScrollButton?.contains(event.target)
      ) {
        return;
      }

      stopAutoplayScroll();
    }

    function stopAutoplayOnKeydown(event: KeyboardEvent) {
      if (
        event.target instanceof Node &&
        autoplayScrollButton?.contains(event.target) &&
        (event.key === " " || event.key === "Enter")
      ) {
        return;
      }

      stopAutoplayScroll();
    }

    function animateScrollTo(targetTop: number, onComplete: () => void) {
      const startY = window.scrollY;
      const distance = targetTop - startY;

      if (prefersReducedMotion || Math.abs(distance) < 1) {
        window.scrollTo({ top: targetTop, behavior: "instant" });
        autoplayScrollAnimationFrame = 0;
        onComplete();
        return;
      }

      const duration = Math.max(500, (Math.abs(distance) / 260) * 1000);
      const startedAt = performance.now();

      function step(now: number) {
        if (!isAutoplayScrollRunning) return;

        const progress = Math.min(1, (now - startedAt) / duration);
        const easedProgress =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo({
          top: startY + distance * easedProgress,
          behavior: "instant",
        });

        if (progress < 1) {
          autoplayScrollAnimationFrame = requestAnimationFrame(step);
        } else {
          window.scrollTo({ top: targetTop, behavior: "instant" });
          autoplayScrollAnimationFrame = 0;
          onComplete();
        }
      }

      autoplayScrollAnimationFrame = requestAnimationFrame(step);
    }

    function navigateToAdjacentStop(direction: -1 | 1) {
      stopAutoplayScroll();

      if (isBookTransitionActive) {
        if (direction < 0) {
          if (
            isBookContactPhotoVisible &&
            !isDirectContactNavigation
          ) {
            showBookTransitionPhoto();
          } else {
            reverseBookTransitionVideo(isDirectContactNavigation);
          }
        } else if (isBookTransitionAtPhoto) {
          showBookContactPhoto();
        }
        return;
      }

      const currentY = window.scrollY;
      const threshold = Math.min(64, Math.max(24, window.innerHeight * 0.06));
      if (
        direction > 0 &&
        achievementWall &&
        isAtAchievementWallBottomStop()
      ) {
        playBookTransitionVideo();
        return;
      }

      const stops = getNavigationStops();
      let currentStopIndex = -1;
      let nearestDistance = threshold + 1;

      stops.forEach((stop, index) => {
        const distance = Math.abs(stop - currentY);
        if (distance < nearestDistance) {
          currentStopIndex = index;
          nearestDistance = distance;
        }
      });

      const targetStop =
        currentStopIndex >= 0
          ? stops[currentStopIndex + direction]
          : direction > 0
            ? stops.find((stop) => stop > currentY + 1)
            : [...stops].reverse().find((stop) => stop < currentY - 1);
      if (targetStop === undefined) return;

      isAutoplayScrollRunning = true;
      animateScrollTo(targetStop, () => {
        isAutoplayScrollRunning = false;
        updateScrollStepControls();
      });
    }

    function navigateToContact() {
      stopAutoplayScroll();
      const achievementBottomStop = getAchievementWallBottomStop();
      const contactPhoto = bookContactPhotoRef.current;
      if (!achievementWall || achievementBottomStop === null || !contactPhoto) {
        return;
      }

      window.history.replaceState(null, "", "#contact");
      stopBookTransitionVideo();
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      clearBookTransitionReverseListeners();
      bookTransitionVideoRef.current?.pause();
      bookTransitionVideoRef.current?.classList.add("is-hidden");
      bookTransitionReverseVideoRef.current?.pause();
      bookTransitionReverseVideoRef.current?.classList.add("is-hidden");
      bookTransitionPhotoRef.current?.classList.add("is-hidden");
      window.scrollTo({
        top: Math.min(maxScrollY, Math.max(0, achievementBottomStop)),
        behavior: "instant",
      });
      contactPhoto.classList.remove("is-hidden");
      achievementWall.classList.remove("is-achievement-wall-checkpoint");
      achievementWall.classList.add(
        "is-book-transition-active",
        "is-book-contact-photo-visible"
      );
      isBookTransitionActive = true;
      isBookTransitionAtPhoto = true;
      isBookContactPhotoVisible = true;
      isDirectContactNavigation = true;
      isBookTransitionReversing = false;
      updateScrollStepControls();
    }

    function navigateToMenuTarget(target: MenuNavigationTarget) {
      stopAutoplayScroll();

      const getElementTop = (element: HTMLElement) =>
        window.scrollY + element.getBoundingClientRect().top;
      let targetTop = 0;

      if (target === "about" && introduction) {
        targetTop =
          getElementTop(introduction) +
          Math.max(0, introduction.offsetHeight - window.innerHeight) * 0.1;
      } else if (target === "portfolio" && portfolioSection) {
        const metrics = getPortfolioScrollMetrics();
        targetTop =
          metrics && portfolioMediaCards?.length
            ? metrics.sectionTop +
              (metrics.mediaScrollDistance * 0.99) /
                portfolioMediaCards.length
            : getElementTop(portfolioSection);
      } else if (target === "achievement" && achievementCopy) {
        targetTop =
          getElementTop(achievementCopy) +
          (achievementCopy.offsetHeight - window.innerHeight) / 2;
      }

      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      window.history.replaceState(null, "", `#${target}`);
      window.scrollTo({
        top: Math.min(maxScrollY, Math.max(0, targetTop)),
        behavior: prefersReducedMotion ? "instant" : "smooth",
      });
    }

    function navigateToPreviousStop() {
      navigateToAdjacentStop(-1);
    }

    function navigateToNextStop() {
      navigateToAdjacentStop(1);
    }

    function startAutoplayScroll(event: MouseEvent) {
      event.preventDefault();
      stopAutoplayScroll();

      if (
        !isBookTransitionActive &&
        achievementWall &&
        isAtAchievementWallBottomStop()
      ) {
        isAutoplayScrollRunning = true;
        isAutoplaySequenceActive = true;
        updateAutoplayControl();
        playBookTransitionVideo();
        return;
      }

      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const stops = getAutoplayScrollStops()
        .map((stop) => ({
          ...stop,
          top: Math.min(maxScrollY, Math.max(0, stop.top)),
        }))
        .filter((stop) => stop.top > window.scrollY + 1);
      if (stops.length === 0) {
        if (
          isBookTransitionActive &&
          isBookTransitionAtPhoto &&
          !isBookContactPhotoVisible
        ) {
          showBookContactPhoto();
        }
        return;
      }

      isAutoplayScrollRunning = true;
      isAutoplaySequenceActive = true;
      updateAutoplayControl();
      let stopIndex = 0;

      function moveToNextStop() {
        if (!isAutoplayScrollRunning) return;
        if (stopIndex >= stops.length) {
          if (
            !isBookTransitionActive &&
            achievementWall &&
            isAtAchievementWallBottomStop()
          ) {
            playBookTransitionVideo();
          } else {
            stopAutoplayScroll();
          }
          return;
        }

        const currentStop = stops[stopIndex];

        function holdAtStop() {
          stopIndex += 1;
          autoplayPauseTimeout = window.setTimeout(() => {
            autoplayPauseTimeout = null;
            if (
              !isBookTransitionActive &&
              achievementWall &&
              isAtAchievementWallBottomStop()
            ) {
              playBookTransitionVideo();
              return;
            }
            moveToNextStop();
          }, currentStop.pauseMs);
        }

        animateScrollTo(currentStop.top, holdAtStop);
      }

      moveToNextStop();
    }

    function hideOrbsForIntroduction() {
      field!.classList.add("is-hidden");
    }

    for (let i = 0; i < count; i++) {
      const baseRadius = (20 + Math.random() * 38) * 2;
      const radius = baseRadius * getOrbScale();
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.18 + Math.random() * 0.22;

      const orb: Orb = {
        x: Math.random() * Math.max(1, width - radius * 2),
        y: Math.random() * Math.max(1, height - radius * 2),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseRadius,
        radius,
        color: colors[i % colors.length],
      };

      orbs.push(orb);

      const element = document.createElement("div");
      element.className = "glass-orb";
      element.setAttribute("aria-hidden", "true");
      element.style.width = `${radius * 2}px`;
      element.style.height = `${radius * 2}px`;
      element.style.setProperty("--orb-color", orb.color);
      element.style.transform =
        `translate3d(${orb.x}px, ${orb.y}px, 0)`;

      field.appendChild(element);
      elements.push(element);
    }

    function resize() {
      portfolioScrollMetricsCache = null;
      introFinished = false;
      lastPortfolioDistance = Number.NaN;
      lastToolkitGridRamp = Number.NaN;
      for (const card of toolkitItems) card.progress = Number.NaN;
      lastMediaSequenceProgress = Number.NaN;
      width = field!.clientWidth;
      height = field!.clientHeight;
      sceneExitVectors.clear();
      polaroid?.style.removeProperty("--polaroid-exit-x");
      polaroid?.style.removeProperty("--polaroid-exit-y");
      introductionClouds?.forEach((cloud) => {
        cloud.style.removeProperty("--cloud-exit-x");
        cloud.style.removeProperty("--cloud-exit-y");
      });
      updateSunProgress();
      updatePortfolioProgress();

      orbs.forEach((orb, index) => {
        orb.radius = orb.baseRadius * getOrbScale();
        elements[index].style.width = `${orb.radius * 2}px`;
        elements[index].style.height = `${orb.radius * 2}px`;

        const maxX = Math.max(0, width - orb.radius * 2);
        const maxY = Math.max(0, height - orb.radius * 2);

        orb.x = Math.min(Math.max(0, orb.x), maxX);
        orb.y = Math.min(Math.max(0, orb.y), maxY);
      });
    }

    function movePointer(event: PointerEvent) {
      const rect = hero!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function clearPointer() {
      pointer.x = -1000;
      pointer.y = -1000;
    }

    function setRandomHoverColor(event: Event) {
      if (!(event.currentTarget instanceof HTMLElement)) return;

      const color =
        hoverColors[Math.floor(Math.random() * hoverColors.length)];

      event.currentTarget.style.setProperty("--hover-color", color);
    }

    function clearHoverColor(event: Event) {
      if (!(event.currentTarget instanceof HTMLElement)) return;

      event.currentTarget.style.removeProperty("--hover-color");
    }

    hero.addEventListener("pointermove", movePointer);
    hero.addEventListener("pointerleave", clearPointer);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", preventManualScroll, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchstart", stopAutoplayOnPointerOrTouch, {
      passive: true,
    });
    window.addEventListener("touchmove", preventManualScroll, {
      passive: false,
      capture: true,
    });
    window.addEventListener("pointerdown", stopAutoplayOnPointerOrTouch);
    window.addEventListener("keydown", stopAutoplayOnKeydown);
    window.addEventListener("keydown", preventManualScrollByKeyboard, true);
    exploreWorkLink?.addEventListener("click", startAutoplayScroll);
    autoplayScrollButton?.addEventListener("click", toggleAutoplayScroll);
    previousScrollButton?.addEventListener("click", navigateToPreviousStop);
    nextScrollButton?.addEventListener("click", navigateToNextStop);
    skillNavigationRef.current = scrollToSkills;
    menuNavigationRef.current = navigateToMenuTarget;
    contactNavigationRef.current = navigateToContact;
    introductionLinks.forEach((link) => {
      link.addEventListener("click", hideOrbsForIntroduction);
    });
    navItems.forEach((item) => {
      item.addEventListener("pointerenter", setRandomHoverColor);
      item.addEventListener("pointerdown", setRandomHoverColor);
      item.addEventListener("pointerleave", clearHoverColor);
      item.addEventListener("focus", setRandomHoverColor);
      item.addEventListener("blur", clearHoverColor);
    });
    updatePortfolioProgress();
    updateSunProgress();
    updateScrollStepControls();
    const initialHash = window.location.hash;
    if (initialHash === "#skill" || initialHash === "#skill-heading") {
      scrollToSkills();
    } else if (initialHash === "#contact") {
      navigateToContact();
    } else {
      const initialTarget =
        initialHash === "#home" || initialHash === "#home-heading"
          ? "home"
          : initialHash === "#about" || initialHash === "#about-heading"
            ? "about"
            : initialHash === "#portfolio" ||
                initialHash === "#portfolio-heading"
              ? "portfolio"
              : initialHash === "#achievement" ||
                  initialHash === "#achievement-heading"
                ? "achievement"
                : null;
      if (initialTarget) navigateToMenuTarget(initialTarget);
    }

    function render(time: number) {
      if (
        !isRunning ||
        prefersReducedMotion ||
        !isHeroInView ||
        !isPageVisible
      ) {
        animationId = 0;
        return;
      }

      const delta = lastTime
        ? Math.min((time - lastTime) / 16.67, 2)
        : 1;

      lastTime = time;

      orbs.forEach((orb) => {
        const centerX = orb.x + orb.radius;
        const centerY = orb.y + orb.radius;

        const dx = centerX - pointer.x;
        const dy = centerY - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        const range = orb.radius + 125;

        if (distance < range) {
          const force = (range - distance) / range;
          const push = force * 0.75 * delta;

          orb.vx += (dx / distance) * push;
          orb.vy += (dy / distance) * push;
        }

        orb.vx *= Math.pow(0.999, delta);
        orb.vy *= Math.pow(0.999, delta);

        const speed = Math.sqrt(
          orb.vx * orb.vx + orb.vy * orb.vy
        );

        const minSpeed = 0.16;
        const maxSpeed = 2.05;

        if (speed < minSpeed) {
          const angle = Math.atan2(orb.vy, orb.vx);
          orb.vx = Math.cos(angle) * minSpeed;
          orb.vy = Math.sin(angle) * minSpeed;
        } else if (speed > maxSpeed) {
          orb.vx = (orb.vx / speed) * maxSpeed;
          orb.vy = (orb.vy / speed) * maxSpeed;
        }

        orb.x += orb.vx * delta;
        orb.y += orb.vy * delta;

        const maxX = Math.max(0, width - orb.radius * 2);
        const maxY = Math.max(0, height - orb.radius * 2);

        if (orb.x <= 0) {
          orb.x = 0;
          orb.vx = Math.abs(orb.vx);
        } else if (orb.x >= maxX) {
          orb.x = maxX;
          orb.vx = -Math.abs(orb.vx);
        }

        if (orb.y <= 0) {
          orb.y = 0;
          orb.vy = Math.abs(orb.vy);
        } else if (orb.y >= maxY) {
          orb.y = maxY;
          orb.vy = -Math.abs(orb.vy);
        }
      });

      for (let i = 0; i < orbs.length; i++) {
        const orb = orbs[i];

        for (let j = i + 1; j < orbs.length; j++) {
          const other = orbs[j];

          const dx =
            other.x + other.radius - (orb.x + orb.radius);

          const dy =
            other.y + other.radius - (orb.y + orb.radius);

          const distance = Math.sqrt(dx * dx + dy * dy) || 1;

          const collisionDistance =
            (orb.radius + other.radius) * 0.65;

          if (distance >= collisionDistance) continue;

          const normalX = dx / distance;
          const normalY = dy / distance;
          const overlap = collisionDistance - distance;

          orb.x -= normalX * overlap * 0.5;
          orb.y -= normalY * overlap * 0.5;

          other.x += normalX * overlap * 0.5;
          other.y += normalY * overlap * 0.5;

          const relativeVelocity =
            (other.vx - orb.vx) * normalX +
            (other.vy - orb.vy) * normalY;

          if (relativeVelocity < 0) {
            orb.vx += relativeVelocity * normalX;
            orb.vy += relativeVelocity * normalY;

            other.vx -= relativeVelocity * normalX;
            other.vy -= relativeVelocity * normalY;
          }
        }
      }

      orbs.forEach((orb, i) => {
        elements[i].style.transform =
          `translate3d(${orb.x}px, ${orb.y}px, 0)`;
      });

      if (
        isRunning &&
        !prefersReducedMotion &&
        isHeroInView &&
        isPageVisible
      ) {
        animationId = requestAnimationFrame(render);
      } else {
        animationId = 0;
      }
    }

    function updateOrbAnimationActivity() {
      const shouldAnimate =
        isRunning &&
        !prefersReducedMotion &&
        isHeroInView &&
        isPageVisible;

      if (shouldAnimate && !animationId) {
        lastTime = 0;
        animationId = requestAnimationFrame(render);
      } else if (!shouldAnimate && animationId) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
    }

    function handlePageVisibilityChange() {
      isPageVisible = document.visibilityState === "visible";
      updateOrbAnimationActivity();
    }

    if ("IntersectionObserver" in window) {
      orbAnimationObserver = new IntersectionObserver((entries) => {
        isHeroInView = Boolean(entries[0]?.isIntersecting);
        updateOrbAnimationActivity();
      });
      orbAnimationObserver.observe(hero);
    }
    document.addEventListener("visibilitychange", handlePageVisibilityChange);
    updateOrbAnimationActivity();

    const bookTransitionVideo = bookTransitionVideoRef.current;
    const bookTransitionReverseVideo = bookTransitionReverseVideoRef.current;
    return () => {
      isRunning = false;
      previewObserver?.disconnect();
      gridObserver?.disconnect();
      cancelAnimationFrame(animationId);
      document.removeEventListener(
        "visibilitychange",
        handlePageVisibilityChange
      );
      if (sunProgressFrame) cancelAnimationFrame(sunProgressFrame);
      if (polaroidAnimationFrame) {
        cancelAnimationFrame(polaroidAnimationFrame);
      }
      if (toolkitScrollAnimationFrame) {
        cancelAnimationFrame(toolkitScrollAnimationFrame);
      }
      if (polaroidStartTimeout !== null) {
        window.clearTimeout(polaroidStartTimeout);
      }

      hero.removeEventListener("pointermove", movePointer);
      hero.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", preventManualScroll, true);
      window.removeEventListener("touchstart", stopAutoplayOnPointerOrTouch);
      window.removeEventListener("touchmove", preventManualScroll, true);
      window.removeEventListener("pointerdown", stopAutoplayOnPointerOrTouch);
      window.removeEventListener("keydown", stopAutoplayOnKeydown);
      window.removeEventListener("keydown", preventManualScrollByKeyboard, true);
      exploreWorkLink?.removeEventListener("click", startAutoplayScroll);
      autoplayScrollButton?.removeEventListener("click", toggleAutoplayScroll);
      previousScrollButton?.removeEventListener(
        "click",
        navigateToPreviousStop
      );
      nextScrollButton?.removeEventListener("click", navigateToNextStop);
      stopAutoplayScroll();
      bookTransitionVideo?.pause();
      bookTransitionReverseVideo?.pause();
      clearBookTransitionReverseListeners();
      heroObserver?.disconnect();
      orbAnimationObserver?.disconnect();
      introductionObserver?.disconnect();
      skillNavigationRef.current = null;
      contactNavigationRef.current = null;

      introductionLinks.forEach((link) => {
        link.removeEventListener("click", hideOrbsForIntroduction);
      });

      navItems.forEach((item) => {
        item.removeEventListener("pointerenter", setRandomHoverColor);
        item.removeEventListener("pointerdown", setRandomHoverColor);
        item.removeEventListener("pointerleave", clearHoverColor);
        item.removeEventListener("focus", setRandomHoverColor);
        item.removeEventListener("blur", clearHoverColor);
      });

      elements.forEach((element) => element.remove());
      menuNavigationRef.current = null;
    };
  }, []);

  return (
    <main>
      <div
        className="site-menu"
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !isSiteMenuOpen) return;
          event.preventDefault();
          setIsSiteMenuOpen(false);
          siteMenuToggleRef.current?.focus();
        }}
      >
        <button
          ref={siteMenuToggleRef}
          className="site-menu-toggle"
          type="button"
          aria-label={isSiteMenuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={isSiteMenuOpen}
          aria-controls="site-menu-panel"
          onClick={() => setIsSiteMenuOpen((isOpen) => !isOpen)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {isSiteMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <nav
          id="site-menu-panel"
          className={`site-menu-panel${isSiteMenuOpen ? " is-open" : ""}`}
          aria-label={t.quickNavigation}
          aria-hidden={!isSiteMenuOpen}
          inert={!isSiteMenuOpen}
        >
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              setIsSiteMenuOpen(false);
              menuNavigationRef.current?.("home");
            }}
          >
            {t.home}
          </a>
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              setIsSiteMenuOpen(false);
              menuNavigationRef.current?.("about");
            }}
          >
            {t.about}
          </a>
          <a
            href="#portfolio"
            onClick={(event) => {
              event.preventDefault();
              setIsSiteMenuOpen(false);
              menuNavigationRef.current?.("portfolio");
            }}
          >
            {t.portfolio}
          </a>
          <a
            href="#skill"
            onClick={(event) => {
              event.preventDefault();
              setIsSiteMenuOpen(false);
              skillNavigationRef.current?.();
            }}
          >
            {t.skills}
          </a>
          <a
            href="#achievement"
            onClick={(event) => {
              event.preventDefault();
              setIsSiteMenuOpen(false);
              menuNavigationRef.current?.("achievement");
            }}
          >
            {t.achievement}
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              setIsSiteMenuOpen(false);
              contactNavigationRef.current?.();
            }}
          >
            {t.contact}
          </a>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls="language-dialog"
            onClick={() => {
              setIsSiteMenuOpen(false);
              openLanguageSelector(siteMenuToggleRef.current ?? undefined);
            }}
          >
            {t.languageMenu}
          </button>
        </nav>
      </div>
      <nav className="scroll-step-controls" aria-label={t.guidedNavigation}>
        <button
          className="scroll-step-button scroll-step-previous"
          type="button"
          aria-label={t.previousStop}
          title={t.previousStop}
        >
          <span>{t.back}</span>
        </button>
        <button
          className="scroll-step-button scroll-step-autoplay"
          type="button"
          aria-label={t.playAutoplay}
          aria-pressed="false"
          title={t.playAutoplay}
        >
          <svg
            className="scroll-step-play-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5.5v13l10-6.5-10-6.5Z" />
          </svg>
          <svg
            className="scroll-step-pause-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          </svg>
        </button>
        <button
          className="scroll-step-button scroll-step-next"
          type="button"
          aria-label={t.nextStop}
          title={t.nextStop}
        >
          <span>{t.next}</span>
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-glow" aria-hidden="true" />

        <div
          className="orb-field"
          ref={fieldRef}
          aria-hidden="true"
        />

        <header
          className="navbar"
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !isSiteMenuOpen) return;
            event.preventDefault();
            setIsSiteMenuOpen(false);
            siteMenuToggleRef.current?.focus();
          }}
        >
          <a
            className="brand"
            href="#home"
            aria-label={`Rafi Fernanda, ${t.home.toLowerCase()}`}
            onClick={(event) => {
              event.preventDefault();
              menuNavigationRef.current?.("home");
            }}
          >
            <Image
              className="brand-logo"
              src="/rf-monogram-black.png"
              alt=""
              width={128}
              height={128}
              loading="eager"
            />
            <span>Rafi Fernanda</span>
          </a>
          <nav
            id="header-navigation"
            className="nav-links"
            aria-label={t.mainNavigation}
          >
            <a
              href="#about"
              onClick={(event) => {
                event.preventDefault();
                setIsSiteMenuOpen(false);
                menuNavigationRef.current?.("about");
              }}
            >
              {t.about}
            </a>
            <a
              href="#portfolio"
              onClick={(event) => {
                event.preventDefault();
                setIsSiteMenuOpen(false);
                menuNavigationRef.current?.("portfolio");
              }}
            >
              {t.portfolio}
            </a>
            <a
              href="#skill"
              onClick={(event) => {
                event.preventDefault();
                setIsSiteMenuOpen(false);
                skillNavigationRef.current?.();
              }}
            >
              {t.skills}
            </a>
            <a
              href="#achievement"
              onClick={(event) => {
                event.preventDefault();
                setIsSiteMenuOpen(false);
                menuNavigationRef.current?.("achievement");
              }}
            >
              {t.achievement}
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                setIsSiteMenuOpen(false);
                contactNavigationRef.current?.();
              }}
            >
              {t.contact}
            </a>
          </nav>
          <span className="navbar-toggle-spacer" aria-hidden="true" />
        </header>

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            {t.available}
          </div>

          <p className="eyebrow">
            {t.heroEyebrow}
          </p>

          <h1>
            {t.heroTitle}
            <br />
            <span className="gradient-text">{t.heroTitleAccent}</span>
          </h1>

          <p className="hero-description">
            {t.heroDescription}
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#portfolio">
              {t.exploreSite}
            </a>
          </div>

        </div>
      </section>

      <section className="content-section introduction-section" id="about">
        <div className="introduction-cloud-stage" aria-hidden="true">
          <div className="introduction-cloud introduction-cloud-left" />
          <div className="introduction-cloud introduction-cloud-right" />
        </div>
        <svg
          className="paper-filter-definitions"
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter
              id="polaroid-page-curl"
              x="-25%"
              y="-25%"
              width="150%"
              height="150%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.008 0.006"
                numOctaves="1"
                seed="3"
                result="paperWaves"
              />
              <feDisplacementMap
                id="polaroid-page-curl-map"
                in="SourceGraphic"
                in2="paperWaves"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <div className="sunrise-stage" aria-hidden="true">
          <div className="sunrise-sun" />
          <div className="section-two-transition">
          </div>
        </div>
        <div className="polaroid-gallery">
          <figure className="polaroid polaroid-portrait">
            <div
              className="polaroid-photo"
              role="img"
              aria-label={t.rafiPortrait}
            />
            <figcaption>Rafi Fernanda</figcaption>
          </figure>
        </div>
        <div className="introduction-copy">
          <p className="section-kicker">{t.introductionKicker}</p>
          <h2>
            {t.introductionTitle}<span>.</span>
          </h2>
          <p>{t.introductionDescription}</p>
        </div>
      </section>

      <section ref={portfolioRef} className="content-section portfolio-section" id="portfolio">
        <div className="portfolio-stage">
          <div className="portfolio-copy">
            <p className="section-kicker">{t.selectedWorkKicker}</p>
            <h2>
              {t.selectedWorkTitle}<span>.</span>
            </h2>
            <p>{t.selectedWorkDescription}</p>
          </div>
          <div className="portfolio-media-stage">
            <div className="portfolio-media-status">
              <div
                className="portfolio-media-counter"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="portfolio-media-count">01</span>
                <span> / {portfolioProjects.length + 1}</span>
              </div>
            </div>
            {Array.from({ length: portfolioProjects.length + 1 }, (_, index) => {
              const project = portfolioProjects[index];
              const number = project?.id ?? "skills";
              const isFinalMedia = project === undefined;
              const isVideo = isFinalMedia;
              const type = isVideo ? "video" : "photo";
              const mediaCategory =
                project
                  ? t.categories[index] ?? t.photo
                  : isVideo
                    ? t.video
                    : t.photo;

              return (
                <article
                  className={`portfolio-media-card is-${type}${isFinalMedia ? " is-final" : ""}${index === 0 ? " is-selected" : ""}`}
                  key={number}
                  aria-label={
                    isFinalMedia
                      ? t.skillsAndTools
                      : project
                        ? `${mediaCategory} ${t.project.toLowerCase()} ${number}`
                        : `${mediaCategory} ${t.template} ${number}`
                  }
                >
                  {isFinalMedia ? (
                    <>
                      <div className="portfolio-media-final-page">
                        <section
                          className="portfolio-media-final-content"
                          id="skill"
                          aria-labelledby="skill-heading"
                        >
                          <p className="section-kicker">{t.toolkitKicker}</p>
                          <h2 id="skill-heading">
                            {t.toolkitTitle}<span>.</span>
                          </h2>
                          <p>{t.toolkitDescription}</p>
                        </section>
                        <section
                          className="portfolio-skills-grid"
                          aria-label={t.skillsAndTools}
                          aria-hidden="true"
                        >
                          <ul>
                            {toolkitSkills.map((skill, index) => (
                              <li
                                className={`portfolio-skill-item${skill.isAdobe ? " is-adobe" : ""}${index >= 12 ? " is-new-tool" : ""}${index % 12 < 6 ? " is-left" : ""}`}
                                key={skill.name}
                                aria-hidden={index >= 12 ? true : undefined}
                                style={{ gridRow: String(skill.row) }}
                              >
                                <span
                                  className={`portfolio-skill-icon is-${skill.icon}`}
                                  aria-hidden="true"
                                >
                                  {skill.icon === "capcut" ||
                                  skill.icon === "canva" ||
                                  skill.icon === "digital-marketing" ||
                                  skill.icon === "ecommerce-management" ||
                                  skill.icon === "business-managing" ||
                                  skill.icon === "english-proficiency" ||
                                  skill.icon === "graphic-design" ||
                                  skill.icon === "technical-drawing" ||
                                  skill.icon === "microsoft-office" ||
                                  skill.icon === "social-media-managing" ||
                                  skill.icon === "illustrating" ||
                                  skill.icon === "affinity" ||
                                  skill.icon === "vscode" ? null : skill.icon === "ai-generative" ? (
                                    <svg viewBox="0 0 64 64">
                                      <path d="M32 6 37.5 24.5 56 30l-18.5 5.5L32 54l-5.5-18.5L8 30l18.5-5.5L32 6Z" />
                                      <path d="m13 5 2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z" />
                                      <path d="m51 40 2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z" />
                                    </svg>
                                  ) : skill.icon === "photography" ? (
                                    <svg viewBox="0 0 64 64">
                                      <path
                                        d="M12 20h10l4-6h12l4 6h10a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                      />
                                      <circle
                                        cx="32"
                                        cy="36"
                                        r="10"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                      />
                                      <circle cx="48" cy="26" r="2" fill="currentColor" />
                                    </svg>
                                  ) : skill.icon === "videography" ? (
                                    <svg viewBox="0 0 64 64">
                                      <path
                                        d="M10 18h25a4 4 0 0 1 4 4v4l15-8v28l-15-8v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                      />
                                    </svg>
                                  ) : skill.icon === "multimedia" ? (
                                    <svg viewBox="0 0 64 64">
                                      <circle
                                        cx="15"
                                        cy="17"
                                        r="8"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                      />
                                      <circle
                                        cx="15"
                                        cy="47"
                                        r="8"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                      />
                                      <path
                                        d="m22 22 30 30M22 42l30-30"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeWidth="3"
                                      />
                                    </svg>
                                  ) : skill.icon === "jewelry-manufacturing" ? (
                                    <svg
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                    >
                                      <path
                                        d="M10.5 3 8 9l4 13 4-13-2.5-6"
                                      />
                                      <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
                                      <path
                                        d="M2 9h20"
                                      />
                                    </svg>
                                  ) : (
                                    <span>{skill.mark}</span>
                                  )}
                                </span>
                                <span className="portfolio-skill-name">
                                  {translateSkillName(skill.name, language)}
                                </span>
                                <span
                                  className="portfolio-skill-rating"
                                  role="img"
                                  aria-label={t.outOfFiveStars.replace(
                                    "{rating}",
                                    String(skill.rating)
                                  )}
                                >
                                  {Array.from({ length: 5 }, (_, starIndex) => (
                                    <span
                                      className={
                                        starIndex < skill.rating
                                          ? "is-filled"
                                          : undefined
                                      }
                                      key={starIndex}
                                    >
                                      ★
                                    </span>
                                  ))}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      </div>
                      <div className="portfolio-media-caption">
                        <span>
                          {(isVideo ? t.video : t.photo).toUpperCase()}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      {project ? (
                        <div className="portfolio-media-photo">
                          {project.type === "video" ? (
                            <video
                              data-src={project.src}
                              autoPlay
                              loop
                              muted
                              playsInline
                              preload="metadata"
                              aria-hidden="true"
                            />
                          ) : (
                            <Image
                              src={project.src}
                              alt={t.portfolioAlts[index] ?? t.photo}
                              width={project.width}
                              height={project.height}
                              sizes="(max-width: 650px) 90vw, 600px"
                            />
                          )}
                        </div>
                      ) : (
                        <div className="portfolio-media-placeholder" />
                      )}
                      <div className="portfolio-media-caption">
                        <Link
                          href={`/projects/${number}`}
                          onClick={dismissPortfolioHint}
                          onAuxClick={(event) => {
                            if (event.button === 1) dismissPortfolioHint();
                          }}
                          prefetch={false}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t.seeMore}
                          <ClickHint />
                        </Link>
                        <span>{mediaCategory}</span>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="skills-gradient-transition"
        aria-label="Section transition"
        aria-hidden="true"
      />

      <section
        className="content-section"
        id="achievement"
      >
        <div className="achievement-wall" ref={achievementWallRef}>
          {emptyAchievementPhotos.map((photo) => (
            <div
              aria-hidden="true"
              className="achievement-frame-blank"
              key={photo.label}
              style={{
                left: `${photo.left}%`,
                top: `${photo.top}%`,
                width: `${photo.width}%`,
                height: `${photo.height}%`,
              }}
            />
          ))}
          {framedAchievementPhotos.map((photo) => (
            <div
              className="achievement-frame-photo"
              key={photo.label}
              style={{
                left: `${photo.left}%`,
                top: `${photo.top}%`,
                width: `${photo.width}%`,
                height: `${photo.height}%`,
              }}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="14vw"
                style={{ objectFit: photo.fit ?? "cover" }}
              />
            </div>
          ))}
          {framedAchievementPhotos.map((photo) => (
            <button
              className="achievement-frame-hit-area"
              type="button"
              key={photo.label}
              aria-label={`${t.enlargePhoto}: ${t.achievementPhotoLabels[achievementPhotos.indexOf(photo)] ?? photo.label}`}
              style={{
                left: `${photo.left}%`,
                top: `${photo.top}%`,
                width: `${photo.width}%`,
                height: `${photo.height}%`,
              }}
              onClick={(event) => {
                dismissAchievementHint();
                zoomToAchievementPhoto(photo, event.currentTarget);
              }}
            >
              {photo.src === "/achievement-fernanda-jewelry.jpg" && <ClickHint />}
            </button>
          ))}
          <AchievementClock gradientId="achievement-clock-face" />
          <video
            ref={bookTransitionVideoRef}
            className="achievement-transition-video"
            aria-label={t.cameraBook}
            muted
            playsInline
            preload="none"
          >
            <source src="/project-09-transition.mp4" type="video/mp4" />
            {t.videoUnsupported}
          </video>
          <video
            ref={bookTransitionReverseVideoRef}
            className="achievement-transition-video is-hidden"
            aria-hidden="true"
            muted
            playsInline
            preload="none"
          >
            <source
              src="/open-book-transition-reverse.mp4"
              type="video/mp4"
            />
          </video>
          <img
            ref={bookTransitionPhotoRef}
            loading="lazy"
            decoding="async"
            className="achievement-transition-photo"
            src="/bg_buku.webp"
            alt={t.openBookOnTable}
            aria-hidden="true"
          />
          <Image
            id="contact"
            ref={bookContactPhotoRef}
            className="achievement-transition-photo achievement-transition-photo--contact is-hidden"
            src="/book-contact-page.jpeg"
            alt={t.openBookContactPage}
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <a
            className="achievement-contact-link achievement-contact-link--email"
            ref={contactHintRef}
            onClick={dismissContactHint}
            href="mailto:rafifernanda.career@gmail.com"
            aria-label={t.emailRafi}
          >
            <ClickHint />
          </a>
          <a
            className="achievement-contact-link achievement-contact-link--instagram"
            onClick={dismissContactHint}
            href="https://www.instagram.com/rafifernanda_/"
            target="_blank"
            rel="noreferrer"
            aria-label={t.openInstagram}
          />
          <a
            className="achievement-contact-link achievement-contact-link--phone"
            onClick={dismissContactHint}
            href="https://wa.me/625171607162"
            target="_blank"
            rel="noreferrer"
            aria-label={t.contactWhatsApp}
          />
        </div>
        <div className="achievement-copy">
          <p className="section-kicker">{t.milestoneKicker}</p>
          <h2>
            {t.milestoneTitle}<span>.</span>
          </h2>
          <p>{t.milestoneDescription}</p>
        </div>
      </section>

      {achievementZoom && (
        <div
          className={`achievement-zoom-overlay${achievementZoom.phase === "open" ? " is-open" : ""}${achievementZoom.phase === "closing" ? " is-closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${t.enlargedPhoto}: ${t.achievementPhotoLabels[achievementPhotos.indexOf(achievementZoom.photo)] ?? achievementZoom.photo.label}.${achievementZoom.photo.description ? ` ${t.achievementCaptions[achievementPhotos.indexOf(achievementZoom.photo)] ?? achievementZoom.photo.description}.` : ""} ${t.returnHint}`}
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setAchievementZoom((current) =>
                current ? { ...current, phase: "closing" } : current
              );
            }
          }}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === "opacity" &&
              achievementZoom.phase === "closing"
            ) {
              setAchievementZoom(null);
              achievementFrameTriggerRef.current?.focus();
            }
          }}
        >
          <button
            className="achievement-zoom-close"
            type="button"
            aria-label={t.closePhoto}
            title={t.closePhoto}
            ref={achievementZoomCloseButtonRef}
            onClick={() => {
              setAchievementZoom((current) =>
                current ? { ...current, phase: "closing" } : current
              );
            }}
          >
            <span aria-hidden="true">×</span>
          </button>
          <div className="achievement-zoom-popout">
            <div className="achievement-zoom-image">
              <Image
                src={achievementZoom.photo.src}
                alt={
                  t.achievementPhotoLabels[
                    achievementPhotos.indexOf(achievementZoom.photo)
                  ] ?? achievementZoom.photo.label
                }
                fill
                sizes="(max-width: 700px) 92vw, 1000px"
                style={{ objectFit: "contain" }}
              />
            </div>
            {achievementZoom.photo.description && (
              <p
                className="achievement-zoom-caption"
              >
                {t.achievementCaptions[
                  achievementPhotos.indexOf(achievementZoom.photo)
                ] ?? achievementZoom.photo.description}
              </p>
            )}
          </div>
        </div>
      )}

    </main>
  );
}
