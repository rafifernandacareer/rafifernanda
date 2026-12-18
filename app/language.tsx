"use client";

import Image from "next/image";
import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "en" | "id";

const translations = {
  en: {
    chooseLanguage: "Choose your language",
    languageEnglish: "English",
    languageIndonesian: "Indonesian",
    confirmLanguagePrompt: "Okay",
    dialogDescription:
      "This website is fully automatic or semi-automatic. You can click on media to get more detail.",
    desktopExperienceNote: "Use a desktop for the best experience.",
    home: "Home",
    about: "About",
    portfolio: "Portfolio",
    skills: "Skills & Tools",
    achievement: "Achievements",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageMenu: "Language",
    quickNavigation: "Quick navigation",
    mainNavigation: "Main navigation",
    guidedNavigation: "Guided page navigation",
    previousStop: "Previous stop",
    nextStop: "Next stop",
    playAutoplay: "Play site autoplay",
    pauseAutoplay: "Pause site autoplay",
    back: "Back",
    next: "Next",
    available: "AVAILABLE FOR OPPORTUNITIES",
    heroEyebrow: "CREATIVE ENTREPRENEUR · DIGITAL EXPLORER",
    heroTitle: "Turning ideas",
    heroTitleAccent: "into experiences.",
    heroDescription:
      "I create digital experiences that blend thoughtful design, creative technology, and a little bit of magic.",
    exploreSite: "Auto Explore Site",
    introductionKicker: "01 / INTRODUCTION",
    introductionTitle: "A little about me",
    introductionDescription:
      "I am a Visual Communication Design graduate from Telkom University with a GPA of 3.62 and over four years of experience in management, graphic design, and manufacturing. I combine creativity, business insight, and problem-solving skills to deliver effective solutions. I am passionate about continuous learning, innovation, and creating meaningful work.",
    selectedWorkKicker: "02 / SELECTED WORK",
    selectedWorkTitle: "Things I've made",
    selectedWorkDescription:
      "A collection of my work, showcasing my creativity, skills, and experience across various projects.",
    toolkitKicker: "03 / TOOLKIT",
    toolkitTitle: "Skills & tools",
    toolkitDescription:
      "These are the skills and tools I use most frequently. I’m also familiar with many others that I use less often.",
    skillsAndTools: "Skills and tools",
    outOfFiveStars: "{rating} out of 5 stars",
    seeMore: "See more",
    photo: "Photo",
    video: "Video",
    project: "Project",
    template: "template",
    milestoneKicker: "04 / MILESTONES",
    milestoneTitle: "Achievements",
    milestoneDescription:
      "A collection of milestones, achievements, and memorable projects.",
    enlargePhoto: "Enlarge photo",
    closePhoto: "Close photo",
    enlargedPhoto: "Enlarged photo",
    descriptionLabel: "Description",
    showDescription: "Show description",
    hideDescription: "Hide description",
    returnHint: "Click or press Escape to return.",
    emailRafi: "Email Rafi Fernanda",
    openInstagram: "Open Instagram @rafifernanda_",
    contactWhatsApp: "Contact via WhatsApp at +625171607162",
    cameraBook: "Camera moving toward an open book",
    openBookOnTable: "Open book on wooden table",
    openBookContactPage:
      "Open book with contact details on the left page and copyright on the right",
    rafiPortrait: "Photo of Rafi Fernanda",
    videoUnsupported: "Your browser does not support video playback.",
    backToSelectedWork: "Back to selected work",
    projectComingSoon: "Project details coming soon.",
    projectStory:
      "This page is ready for the story, visuals, and details of this project.",
    projectMediaComingSoon: "Project description and media will be added here.",
    photographyFilters: "Filter photography by category",
    allPhotos: "All",
    landscape: "Landscape",
    portrait: "Portrait",
    product: "Product",
    architectural: "Architectural",
    mediaTemplate: "Template media for Project",
    mediaGallery: "Media for Project",
    portraitAlbum: "Portrait photo album",
    column: "column",
    enlargeVideo: "Enlarge video",
    open3DModel: "Open 3D model preview",
    closeMedia: "Close media",
    enlargedVideo: "Enlarged video",
    interactive3DModel: "Interactive 3D model",
    loadingViewer: "Loading 3D viewer…",
    loadingModel: "Loading 3D model…",
    webglUnavailable: "WebGL is unavailable in this browser.",
    invalidModel: "This STL file does not contain a 3D model.",
    invalidDimensions: "This STL file has invalid model dimensions.",
    modelDisplayFailed: "This STL file could not be displayed.",
    modelLoadFailed: "The STL model could not be loaded.",
    modelLoadStatus: "The STL model could not be loaded ({status}).",
    categories: [
      "Photography",
      "Videography",
      "Graphic Design",
      "Multimedia Editing",
      "3D CAD",
      "Apps / Web",
    ],
    portfolioAlts: [
      "A boat and the reflection of the Indonesian flag by the shore.",
      "A videography project preview.",
      "A promotional banner for Segerin drinks in three flavors.",
      "A fantasy illustration of a woman in white and gold beside a waterfall.",
      "A Matrix 9.0 screenshot showing a 3D CAD jewelry model and render.",
      "A promotional poster for the Point Blank Fiper Store account.",
    ],
    achievementPhotoLabels: [
      "Photo in the left frame",
      "Photo in the upper-left frame",
      "Photo in the lower-left frame",
      "Photo in the center frame",
      "Photo in the upper-center frame",
      "Photo in the black frame",
      "Rafi Fernanda construction project photo",
    ],
    achievementCaptions: [
      "Online food business SEGERIN, 2024–present",
      "Freelance data collection at ConsultBae India Pvt Ltd., 2026",
      "",
      "Fernanda Jewelry custom jewelry business, 2023–present",
      "Internship at Toko Mas Leo Putra, 2022",
      "Fiper Store online gaming business, 2021–present",
      "First place, Indonesian Construction Photography by KemenPUPR and LPJK, 2019",
    ],
  },
  id: {
    chooseLanguage: "Pilih bahasa",
    languageEnglish: "Inggris",
    languageIndonesian: "Indonesia",
    confirmLanguagePrompt: "Oke",
    dialogDescription:
      "Website ini sepenuhnya otomatis atau semi-otomatis. Anda dapat mengeklik media untuk melihat detail lebih lanjut.",
    desktopExperienceNote: "Gunakan desktop untuk pengalaman terbaik.",
    home: "Beranda",
    about: "Tentang",
    portfolio: "Portofolio",
    skills: "Keahlian & Alat",
    achievement: "Pencapaian",
    contact: "Kontak",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    languageMenu: "Bahasa",
    quickNavigation: "Navigasi cepat",
    mainNavigation: "Navigasi utama",
    guidedNavigation: "Navigasi halaman terpandu",
    previousStop: "Bagian sebelumnya",
    nextStop: "Bagian berikutnya",
    playAutoplay: "Putar penjelajahan otomatis",
    pauseAutoplay: "Jeda penjelajahan otomatis",
    back: "Kembali",
    next: "Lanjut",
    available: "TERBUKA UNTUK PELUANG",
    heroEyebrow: "WIRAUSAHA KREATIF · PENJELAJAH DIGITAL",
    heroTitle: "Mengubah ide",
    heroTitleAccent: "menjadi pengalaman.",
    heroDescription:
      "Saya menciptakan pengalaman digital yang memadukan desain penuh pertimbangan, teknologi kreatif, dan sedikit keajaiban.",
    exploreSite: "Jelajahi Situs Otomatis",
    introductionKicker: "01 / PERKENALAN",
    introductionTitle: "Tentang saya",
    introductionDescription:
      "Saya lulusan Desain Komunikasi Visual dari Telkom University dengan IPK 3,62 dan pengalaman lebih dari empat tahun di bidang manajemen, desain grafis, dan manufaktur. Saya memadukan kreativitas, wawasan bisnis, dan kemampuan memecahkan masalah untuk menghasilkan solusi yang efektif. Saya antusias untuk terus belajar, berinovasi, dan menciptakan karya yang bermakna.",
    selectedWorkKicker: "02 / KARYA PILIHAN",
    selectedWorkTitle: "Karya yang saya buat",
    selectedWorkDescription:
      "Kumpulan karya yang menampilkan kreativitas, keahlian, dan pengalaman saya dalam berbagai proyek.",
    toolkitKicker: "03 / PERANGKAT KERJA",
    toolkitTitle: "Keahlian & alat",
    toolkitDescription:
      "Berikut keahlian dan alat yang paling sering saya gunakan. Saya juga mengenal banyak alat lain yang lebih jarang digunakan.",
    skillsAndTools: "Keahlian dan alat",
    outOfFiveStars: "{rating} dari 5 bintang",
    seeMore: "Lihat selengkapnya",
    photo: "Foto",
    video: "Video",
    project: "Proyek",
    template: "templat",
    milestoneKicker: "04 / PENCAPAIAN",
    milestoneTitle: "Pencapaian",
    milestoneDescription:
      "Kumpulan pencapaian, momen penting, dan proyek yang berkesan.",
    enlargePhoto: "Perbesar foto",
    closePhoto: "Tutup foto",
    enlargedPhoto: "Foto diperbesar",
    descriptionLabel: "Deskripsi",
    showDescription: "Tampilkan deskripsi",
    hideDescription: "Sembunyikan deskripsi",
    returnHint: "Klik atau tekan Escape untuk kembali.",
    emailRafi: "Kirim email ke Rafi Fernanda",
    openInstagram: "Buka Instagram @rafifernanda_",
    contactWhatsApp: "Hubungi melalui WhatsApp di +625171607162",
    cameraBook: "Kamera bergerak mendekati buku yang terbuka",
    openBookOnTable: "Buku terbuka di atas meja kayu",
    openBookContactPage:
      "Buku terbuka dengan detail kontak di halaman kiri dan hak cipta di halaman kanan",
    rafiPortrait: "Foto Rafi Fernanda",
    videoUnsupported: "Browser Anda tidak mendukung pemutaran video.",
    backToSelectedWork: "Kembali ke karya pilihan",
    projectComingSoon: "Detail proyek segera hadir.",
    projectStory:
      "Halaman ini siap menampilkan cerita, visual, dan detail proyek ini.",
    projectMediaComingSoon: "Deskripsi dan media proyek akan ditambahkan di sini.",
    photographyFilters: "Filter fotografi berdasarkan kategori",
    allPhotos: "Semua",
    landscape: "Lanskap",
    portrait: "Potret",
    product: "Produk",
    architectural: "Arsitektur",
    mediaTemplate: "Templat media Proyek",
    mediaGallery: "Media Proyek",
    portraitAlbum: "Album foto potret",
    column: "kolom",
    enlargeVideo: "Perbesar video",
    open3DModel: "Buka pratinjau model 3D",
    closeMedia: "Tutup media",
    enlargedVideo: "Video diperbesar",
    interactive3DModel: "Model 3D interaktif",
    loadingViewer: "Memuat penampil 3D…",
    loadingModel: "Memuat model 3D…",
    webglUnavailable: "WebGL tidak tersedia di browser ini.",
    invalidModel: "Berkas STL ini tidak berisi model 3D.",
    invalidDimensions: "Dimensi model STL ini tidak valid.",
    modelDisplayFailed: "Berkas STL ini tidak dapat ditampilkan.",
    modelLoadFailed: "Model STL tidak dapat dimuat.",
    modelLoadStatus: "Model STL tidak dapat dimuat ({status}).",
    categories: [
      "Fotografi",
      "Videografi",
      "Desain Grafis",
      "Multimedia Editing",
      "CAD 3D",
      "Apps / Web",
    ],
    portfolioAlts: [
      "Perahu dan pantulan bendera merah putih di tepi pantai.",
      "Pratinjau proyek videografi.",
      "Banner promosi minuman Segerin dengan tiga varian minuman.",
      "Ilustrasi fantasi seorang perempuan berpakaian putih dan emas di tepi air terjun.",
      "Screenshot Matrix 9.0 menampilkan model perhiasan emas dalam 3D CAD dan render.",
      "Poster promosi akun Point Blank Fiper Store.",
    ],
    achievementPhotoLabels: [
      "Foto di bingkai sebelah kiri",
      "Foto di bingkai atas kiri",
      "Foto di bingkai bawah kiri",
      "Foto di bingkai tengah",
      "Foto di bingkai atas tengah",
      "Foto di bingkai hitam",
      "Foto proyek konstruksi Rafi Fernanda",
    ],
    achievementCaptions: [
      "Bisnis makanan SEGERIN, 2024–sekarang",
      "Pekerjaan lepas pengumpulan data di ConsultBae India Pvt Ltd., 2026",
      "",
      "Bisnis perhiasan kustom Fernanda Jewelry, 2023–sekarang",
      "Kegiatan magang di Toko Mas Leo Putra, 2022",
      "Bisnis game online Fiper Store, 2021–sekarang",
      "Juara 1 Foto Konstruksi Indonesia oleh KemenPUPR dan LPJK, 2019",
    ],
  },
} as const;

type Translations =
  | (typeof translations)["en"]
  | (typeof translations)["id"];
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  openLanguageSelector: (trigger?: HTMLElement) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getLanguageSnapshot(): Language {
  const savedLanguage = window.localStorage.getItem("site-language");
  return savedLanguage === "id" ? "id" : "en";
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("site-language-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("site-language-change", onChange);
  };
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}

const skillNameTranslations: Record<string, { en: string; id: string }> = {
  Photography: { en: "Photography", id: "Fotografi" },
  Videography: { en: "Videography", id: "Videografi" },
  "Multimedia Editing": {
    en: "Multimedia Editing",
    id: "Penyuntingan Multimedia",
  },
  "Jewelry Manufacturing": {
    en: "Jewelry Manufacturing",
    id: "Manufaktur Perhiasan",
  },
  "Graphic Design": { en: "Graphic Design", id: "Desain Grafis" },
  "Technical Drawing": { en: "Technical Drawing", id: "Gambar Teknik" },
  "English Proficiency": {
    en: "English Proficiency",
    id: "Kemampuan Bahasa Inggris",
  },
  Illustrating: { en: "Illustrating", id: "Ilustrasi" },
  "Social Media Managing": {
    en: "Social Media Management",
    id: "Manajemen Media Sosial",
  },
  "Digital Marketing": { en: "Digital Marketing", id: "Pemasaran Digital" },
  "E-commerce Managing": {
    en: "E-commerce Management",
    id: "Manajemen E-commerce",
  },
  "Business Managing": { en: "Business Management", id: "Manajemen Bisnis" },
};

const mediaDescriptionTranslations: Record<string, string> = {
  "Fasad masjid dengan kubah, ornamen geometris, dan langit biru.":
    "Mosque facade with a dome, geometric ornamentation, and a blue sky.",
  "Menara masjid menjulang di bawah langit biru.":
    "A mosque minaret rising beneath a blue sky.",
  "Lampu lalu lintas menyala merah di bawah langit mendung dengan kabel listrik.":
    "A red traffic light beneath a cloudy sky, crossed by power lines.",
  "Perahu dan pantulan bendera merah putih di tepi pantai.":
    "A boat and the reflection of the Indonesian flag by the shore.",
  "Pengunjung berkostum robot di area Taman Kota Kuningan.":
    "A visitor dressed as a robot at Kuningan City Park.",
  "Lampu sorot tinggi terlihat di bawah langit mendung.":
    "Tall floodlights beneath a cloudy sky.",
  "Keramaian pagi di Taman Kota Kuningan.":
    "A busy morning at Kuningan City Park.",
  "Pengunjung di tangga merah Taman Kota Kuningan.":
    "Visitors on the red stairs at Kuningan City Park.",
  "Pembangunan terowongan dan struktur jalan di kawasan perbukitan.":
    "Tunnel and road structure construction in a hilly area.",
  "Langit malam ungu berbintang di atas permukiman dan menara masjid.":
    "A starry purple night sky above a neighborhood and mosque minaret.",
  "Cincin pria minimalis perak dalam foto produk.":
    "A minimalist silver men's ring in a product photo.",
  "Logo Fiper Store hitam pada latar putih.":
    "The black Fiper Store logo on a white background.",
  "Poster promo Call of Duty Mobile dengan senjata legendaris.":
    "A Call of Duty Mobile promotion poster featuring a legendary weapon.",
  "Logo Hey Sa berwarna pirus.": "The turquoise Hey Sa logo.",
  "Banner SegeRin dengan judul Segar Setiap Saat.":
    "A SegeRin banner with the headline 'Fresh Every Moment.'",
  "Logo monogram RF hitam.": "The black RF monogram logo.",
  "Poster promosi desain cincin custom Fernanda Jewelry.":
    "A Fernanda Jewelry custom ring design promotion poster.",
  "Poster produk cincin emas dari Toko Mas Leo Putra.":
    "A gold ring product poster for Toko Mas Leo Putra.",
  "Poster kalung emas dari Toko Mas Leo Putra.":
    "A gold necklace poster for Toko Mas Leo Putra.",
  "Poster promosi menu minuman SegeRin.":
    "A SegeRin drink menu promotion poster.",
  "Poster promosi tiga varian minuman SegeRin.":
    "A promotion poster for three SegeRin drink flavors.",
  "Poster promo Milo SegeRin.": "A SegeRin Milo promotion poster.",
  "Poster pembayaran QRIS SegeRin.": "A SegeRin QRIS payment poster.",
  "Infografik pilihan kadar gula minuman SegeRin.":
    "An infographic of SegeRin drink sugar-level options.",
  "Logo Fernanda Jewelry berwarna biru.": "The blue Fernanda Jewelry logo.",
  "Poster pilihan warna cincin emas, rose gold, dan perak.":
    "A poster showing gold, rose gold, and silver ring color options.",
  "Poster pilihan batu permata imitasi, mulia, dan berlian.":
    "A poster showing imitation gemstones, precious stones, and diamond options.",
  "Tabel ukuran cincin berdasarkan keliling dan diameter.":
    "A ring size chart based on circumference and diameter.",
  "Panduan mengukur jari untuk menentukan ukuran cincin.":
    "A guide to measuring a finger to find the correct ring size.",
  "Foto produk sosis SegeRin dalam kemasan.":
    "A packaged SegeRin sausage product photo.",
  "Foto produk kentang goreng SegeRin.":
    "A SegeRin french fries product photo.",
  "Foto produk nugget SegeRin dalam kemasan.":
    "A packaged SegeRin nugget product photo.",
  "Desain kartu autentik Fernanda Jewelry.":
    "A Fernanda Jewelry authenticity card design.",
  "Ilustrasi pertarungan fantasi antara pendekar berzirah ungu dan makhluk yang terikat rantai.":
    "A fantasy battle illustration between a warrior in purple armor and a chained creature.",
  "Ilustrasi pendekar fantasi berbusana putih dan emas di tengah hutan berkabut.":
    "A fantasy warrior in white and gold standing in a misty forest.",
  "Poster promosi akun Point Blank Fiper Store.":
    "A promotional poster for the Point Blank Fiper Store account.",
  "Poster promosi penjualan akun Gmail fresh Fiper Store.":
    "A Fiper Store promotional poster for fresh Gmail accounts.",
  "Poster promosi saldo PayPal Fiper Store.":
    "A Fiper Store promotional poster for PayPal balance.",
  "Poster jasa rank Call of Duty Mobile Fiper Store.":
    "A Fiper Store Call of Duty Mobile ranking service poster.",
  "Render sepasang cincin perak dengan berlian.":
    "A render of a pair of silver rings with diamonds.",
  "Ilustrasi dinding biru dengan bingkai foto dan meja kayu.":
    "An illustration of a blue wall with picture frames and a wooden table.",
  "Desain halaman kontak pada buku terbuka.":
    "A contact page design in an open book.",
  "Video transisi Project 09": "Project 09 transition video",
  "Video transisi": "Transition video",
  "Character sheet Rin dengan berbagai pose dan ekspresi.":
    "Rin character sheet with different poses and expressions.",
  "Character sheet Baby Rin dengan berbagai pose dan ekspresi.":
    "Baby Rin character sheet with different poses and expressions.",
  "Video kungfu": "Kung fu video",
  "Video dance": "Dance video",
  "Portrait seorang wanita mengenakan hijab biru":
    "Portrait of a woman wearing a blue hijab",
  "Dua manekin mengenakan busana merah": "Two mannequins wearing red outfits",
  "Manekin mengenakan kebaya merah": "A mannequin wearing a red kebaya",
  "Potret seorang pria di atap gedung": "Portrait of a man on a rooftop",
  "Seorang pria membaca buku dalam cahaya jingga":
    "A man reading a book in warm orange light",
  "Seorang pria memainkan ukulele": "A man playing a ukulele",
  "Seorang pria memegang bola": "A man holding a ball",
  "Potret wisudawati mengenakan toga biru":
    "Portrait of a graduate wearing a blue gown",
  "Wisudawati berpose dengan tali toga":
    "A graduate posing with her graduation stole",
};

export function translateSkillName(name: string, language: Language) {
  return skillNameTranslations[name]?.[language] ?? name;
}

export function localizeMediaDescription(
  description: string,
  language: Language
) {
  return language === "en"
    ? mediaDescriptionTranslations[description] ?? description
    : description;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );
  const setLanguage = useCallback((selectedLanguage: Language) => {
    window.localStorage.setItem("site-language", selectedLanguage);
    window.dispatchEvent(new Event("site-language-change"));
  }, []);
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [hasCheckedLanguagePreference, setHasCheckedLanguagePreference] =
    useState(false);
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(false);
  const [hasConfirmedLanguage, setHasConfirmedLanguage] = useState(false);
  const englishButtonRef = useRef<HTMLButtonElement>(null);
  const indonesianButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const t = translations[language];
  const openLanguageSelector = useCallback((trigger?: HTMLElement) => {
    returnFocusRef.current = trigger ?? null;
    setHasSelectedLanguage(true);
    setHasConfirmedLanguage(false);
    setIsPromptOpen(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("site-language");
    setIsPromptOpen(savedLanguage !== "en" && savedLanguage !== "id");
    setHasCheckedLanguagePreference(true);
  }, []);

  useEffect(() => {
    if (!isPromptOpen) {
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (hasConfirmedLanguage
      ? closeButtonRef.current
      : englishButtonRef.current
    )?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [hasConfirmedLanguage, isPromptOpen]);

  const chooseLanguage = (selectedLanguage: Language) => {
    setLanguage(selectedLanguage);
    setHasSelectedLanguage(true);
    setHasConfirmedLanguage(true);
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, openLanguageSelector, t }}
    >
      <div inert={!hasCheckedLanguagePreference || isPromptOpen}>{children}</div>
      {hasCheckedLanguagePreference && isPromptOpen && (
        <div className="language-dialog-backdrop">
          <section
            id="language-dialog"
            className="language-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-dialog-title"
            aria-describedby="language-dialog-description"
            onKeyDown={(event) => {
              if (event.key === "Escape" && hasSelectedLanguage) {
                event.preventDefault();
                setIsPromptOpen(false);
                return;
              }
              if (event.key !== "Tab") return;
              if (hasConfirmedLanguage) {
                if (
                  event.shiftKey &&
                  document.activeElement === englishButtonRef.current
                ) {
                  event.preventDefault();
                  closeButtonRef.current?.focus();
                } else if (
                  !event.shiftKey &&
                  document.activeElement === closeButtonRef.current
                ) {
                  event.preventDefault();
                  englishButtonRef.current?.focus();
                }
                return;
              }
              if (event.shiftKey && document.activeElement === englishButtonRef.current) {
                event.preventDefault();
                indonesianButtonRef.current?.focus();
              } else if (
                !event.shiftKey &&
                document.activeElement === indonesianButtonRef.current
              ) {
                event.preventDefault();
                englishButtonRef.current?.focus();
              }
            }}
          >
            <h1 id="language-dialog-title">Hello..!!!</h1>
            <p className="language-dialog-prompt">{t.chooseLanguage}</p>
            <div
              className="language-dialog-options"
              role="group"
              aria-label={t.chooseLanguage}
            >
              <button
                ref={englishButtonRef}
                className={
                  hasConfirmedLanguage && language === "en"
                    ? "is-selected"
                    : undefined
                }
                type="button"
                onClick={() => chooseLanguage("en")}
              >
                <Image
                  src="/flag-united-kingdom.svg"
                  alt=""
                  width={30}
                  height={20}
                  loading="eager"
                />
                <span>{t.languageEnglish}</span>
              </button>
              <button
                ref={indonesianButtonRef}
                className={
                  hasConfirmedLanguage && language === "id"
                    ? "is-selected"
                    : undefined
                }
                type="button"
                onClick={() => chooseLanguage("id")}
              >
                <Image
                  src="/flag-indonesia.svg"
                  alt=""
                  width={30}
                  height={20}
                  loading="eager"
                />
                <span>{t.languageIndonesian}</span>
              </button>
            </div>
            <p id="language-dialog-description">
              {t.dialogDescription}
              <br />
              {t.desktopExperienceNote}
            </p>
            {hasConfirmedLanguage && (
              <button
                ref={closeButtonRef}
                className="language-dialog-confirm"
                type="button"
                onClick={() => setIsPromptOpen(false)}
              >
                {t.confirmLanguagePrompt}
              </button>
            )}
          </section>
        </div>
      )}
    </LanguageContext.Provider>
  );
}
