export type ProjectCategory = "Identiteit" | "Print" | "Digitaal" | "Motion";
export type ProjectOrigin = "Schoolproject" | "Klantproject";

export interface ProjectPlate {
  caption: string;
  imageSrc: string;
  videoSrc?: string;
  /** "full" voor brede spreads/presentatiebladen, "half" om twee beelden naast elkaar te zetten */
  layout?: "full" | "half";
  /** "contain" op lichte galerijmat voor drukwerk/dielines, "cover" voor aflopende foto's/mockups */
  fit?: "cover" | "contain";
  /** Optionele beeldverhouding zodat naast elkaar geplaatste foto's exact gelijk uitlijnen */
  aspect?: "portrait" | "square" | "landscape";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  projectType: ProjectOrigin;
  course: string;
  role: string;
  tools: string[];
  imageSrc: string;
  videoSrc?: string;
  /** Natuurlijke beeldverhouding voor de overzichtsgalerij */
  coverAspect: "portrait" | "square" | "landscape";
  liveUrl?: string;
  lead: string;
  story: string[];
  plates: ProjectPlate[];
}

export const portfolioProfile = {
  name: "Thijmen Koster",
  role: "Student Mediavormgeven",
  location: "Nederland",
  headline: "Identiteit, verpakking, print, motion en web.",
  bio: "Portfolio van Thijmen Koster — student Mediavormgeven. Een selectie van school- en praktijkprojecten, van handgetekend logo en drukwerk-dieline tot video-edit en live website.",
  email: "hallo@thijmenkoster.nl",
  disciplines: [
    "Merkidentiteit & logo-ontwerp",
    "Verpakkingen & dielines",
    "Editorial & magazine-opmaak",
    "Stadsfotografie & Lightroom-grading",
    "Video-editing & motion overlays",
    "Webdesign & AI-assisted prototyping",
  ],
  tools: [
    "Illustrator",
    "InDesign",
    "Photoshop",
    "Lightroom",
    "Figma",
    "Next.js",
  ],
  education: [
    {
      period: "Heden",
      title: "MBO Mediavormgeven",
      detail: "Merkidentiteit, typografie, fotografie, drukwerk en digitale media.",
    },
    {
      period: "2025 — 2026",
      title: "Projecten & opdrachten",
      detail: "BITE. (Chew on It), The flying Pegasus, HYGGE magazine, MedHemScience, Drachten in Beeld en MoveFit Promo.",
    },
  ],
  socials: [
    { label: "hallo@thijmenkoster.nl", href: "mailto:hallo@thijmenkoster.nl" },
    { label: "medhemscience-v3.vercel.app", href: "https://medhemscience-v3.vercel.app/" },
  ],
};

export const projects: Project[] = [
  {
    slug: "bite-chew-on-it",
    title: "BITE.",
    subtitle: "Merkidentiteit, verpakkings-dieline en campagne voor een kauwgommerk",
    year: "2025",
    category: "Identiteit",
    projectType: "Schoolproject",
    course: "Chew on It (Week 1–8)",
    role: "Onderzoek, identiteit, packaging & campagne",
    tools: ["Illustrator", "InDesign", "Photoshop"],
    imageSrc: "/projects/bite/poster-1.jpg",
    coverAspect: "portrait",
    lead: "BITE. ('Leave a taste.') is een minimalistisch kauwgommerk voor doelgroep Sem (22) — weg van felgekleurd supermarktsnoep, richting een herbruikbaar matzwart schuifblikje.",
    story: [
      "In acht weken doorliep ik het volledige ontwerpproces: marktonderzoek, doelgroeppersona, moodboard, handmatige logoschetsen en vectorisatie. Het kleurenpalet bleef bewust beperkt tot matzwart (#000000), wit (#FFFFFF) en staalgrijs (#8E8E93).",
      "Het resultaat is één herkenbare lijn over alle middelen: een mini-huisstijl, een drukklare verpakkings-dieline (met ingrediëntenlijst en barcode), campagneposter, Instagram-uiting en webconcept.",
    ],
    plates: [
      {
        caption: "Campagneposter — A-formaat",
        imageSrc: "/projects/bite/poster-1.jpg",
        layout: "half",
        fit: "cover",
      },
      {
        caption: "Instagram-uiting in lijn met de campagne",
        imageSrc: "/projects/bite/instagram.jpg",
        layout: "half",
        fit: "cover",
      },
      {
        caption: "Mini-huisstijl — logo, kleurcodes en typografie",
        imageSrc: "/projects/bite/huisstijl-1.jpg",
        layout: "full",
        fit: "contain",
      },
      {
        caption: "Packaging dieline — platte werktekening voor metalen schuifblikje",
        imageSrc: "/projects/bite/dieline-1.jpg",
        layout: "full",
        fit: "contain",
      },
      {
        caption: "Webconcept voor BITE.",
        imageSrc: "/projects/bite/webconcept-1.jpg",
        layout: "full",
        fit: "contain",
      },
      {
        caption: "Moodboard — materiaal en sfeer",
        imageSrc: "/projects/bite/moodboard.jpg",
        layout: "half",
        fit: "contain",
      },
      {
        caption: "Logoschetsen — vormonderzoek",
        imageSrc: "/projects/bite/logoschetsen.png",
        layout: "half",
        fit: "contain",
      },
      {
        caption: "Doelgroepprofiel & persona — Sem (22)",
        imageSrc: "/projects/bite/persona.jpg",
        layout: "full",
        fit: "contain",
      },
    ],
  },
  {
    slug: "the-flying-pegasus",
    title: "The flying Pegasus",
    subtitle: "Huisstijl, menukaart en bedrijfskleding voor een boutique hotel & wellness",
    year: "2026",
    category: "Identiteit",
    projectType: "Schoolproject",
    course: "Skills Opdracht — Vectorisatie & Huisstijl",
    role: "Logo-ontwerp, vectorisatie, drukwerk & mockups",
    tools: ["Illustrator", "InDesign", "Photoshop"],
    imageSrc: "/projects/pegasus/mockup-polo.jpg",
    coverAspect: "square",
    lead: "Een rustige, verzorgde identiteit voor The flying Pegasus (Boutique Hotel & Wellness), afgestemd op een millennial-doelgroep tussen 30 en 45 jaar.",
    story: [
      "De handgetekende Pegasus-schets heb ik in Illustrator gevectoriseerd met vloeiende Bézier-curven. Als hoofdkleur koos ik zacht lavendel (#C6C0E1), gecombineerd met eikenhoutaccent (#B89B7A), saliegroen en diep antraciet.",
      "De identiteit is uitgewerkt in een complete logopresentatie (hoofd-, monochrome en diapositieve variant), een tweezijdige menukaart met Cormorant Garamond en Lato Light, en toepassingen op receptie-polo's en restaurant-schorten.",
    ],
    plates: [
      {
        caption: "Receptie-polo met geborduurd logo",
        imageSrc: "/projects/pegasus/mockup-polo.jpg",
        layout: "half",
        fit: "cover",
      },
      {
        caption: "Restaurant-schort in huisstijl",
        imageSrc: "/projects/pegasus/mockup-schort.jpg",
        layout: "half",
        fit: "cover",
      },
      {
        caption: "Logopresentatie, varianten en kleurenpalet",
        imageSrc: "/projects/pegasus/logo-presentatie-1.jpg",
        layout: "full",
        fit: "contain",
      },
      {
        caption: "Menukaart — voorzijde",
        imageSrc: "/projects/pegasus/menukaart-1.jpg",
        layout: "half",
        fit: "contain",
      },
      {
        caption: "Menukaart — binnenzijde",
        imageSrc: "/projects/pegasus/menukaart-2.jpg",
        layout: "half",
        fit: "contain",
      },
    ],
  },
  {
    slug: "hygge-wintereditie",
    title: "HYGGE — Wintereditie",
    subtitle: "Redactioneel lifestylemagazine in InDesign",
    year: "2026",
    category: "Print",
    projectType: "Schoolproject",
    course: "Editorial & Magazine Design",
    role: "Vormgeving (met Dennis Knapper)",
    tools: ["InDesign", "Photoshop"],
    imageSrc: "/projects/hygge/page-01.jpg",
    coverAspect: "portrait",
    lead: "De wintereditie van lifestylemagazine HYGGE: een redactionele uitgave rond warmte, rust en fotografie, met ruime marges en een helder bladritme.",
    story: [
      "Samen met Dennis Knapper ontwierp ik de omslag — een zwart-wit portret met klassieke serif-kop en rood script-accent — en de redactionele spreads voor het voorwoord, de inhoudsopgave, kort nieuws en de Chocomel-productshoot.",
      "Door per spread te wisselen tussen veel witruimte en een volvlak-foto blijft het magazine rustig leesbaar en visueel afwisselend.",
    ],
    plates: [
      {
        caption: "Omslag — Wintereditie",
        imageSrc: "/projects/hygge/page-01.jpg",
        layout: "full",
        fit: "contain",
      },
      {
        caption: "Spread 01 — Voorwoord, colofon en inhoudsopgave",
        imageSrc: "/projects/hygge/page-02.jpg",
        layout: "full",
        fit: "contain",
      },
      {
        caption: "Spread 02 — Kort nieuws & Chocomel productshoot (fotografie: Melissa Sijbesma)",
        imageSrc: "/projects/hygge/page-03.jpg",
        layout: "full",
        fit: "contain",
      },
    ],
  },
  {
    slug: "medhemscience",
    title: "MedHemScience",
    subtitle: "Website voor een medisch technologiebedrijf in Emmen",
    year: "2026",
    category: "Digitaal",
    projectType: "Klantproject",
    course: "Webdesign & AI-assisted build",
    role: "Art direction, webdesign & AI-assisted development",
    tools: ["Next.js", "Tailwind CSS", "AI-workflow", "Vercel"],
    imageSrc: "/projects/medhemscience/cover.jpg",
    coverAspect: "landscape",
    liveUrl: "https://medhemscience-v3.vercel.app/",
    lead: "Corporate website voor MedHemScience B.V. in Emmen — specialist in HemoFreeze® cryopreservatiezakken en medische cleanroom contract manufacturing.",
    story: [
      "De uitdaging was om specialistische medische en kwaliteitsinformatie (QA-to-QA, 600 mL & 1000 mL cryobags) helder, rustig en direct scanbaar te presenteren.",
      "Met een strak verticaal raster, diep marineblauw, helder wit en diagonale kleurbanden uit het logo — gebouwd met behulp van moderne AI-tools en live gezet op Vercel.",
    ],
    plates: [
      {
        caption: "Desktop-overzicht — hero-sectie met kerngegevens en navigatie",
        imageSrc: "/projects/medhemscience/cover.jpg",
        layout: "full",
        fit: "contain",
      },
    ],
  },
  {
    slug: "drachten-in-beeld",
    title: "Drachten in Beeld",
    subtitle: "Fotoboek en eigen stadsfotografie in kleur en zwart-wit",
    year: "2026",
    category: "Print",
    projectType: "Schoolproject",
    course: "Periode 3 — Fotografie & Editorial",
    role: "Locatiefotografie, Lightroom-nabewerking & opmaak",
    tools: ["Lightroom", "InDesign"],
    imageSrc: "/projects/drachten/cover.jpg",
    coverAspect: "landscape",
    lead: "Een fotografisch boekproject rond Drachten voor nieuwe bewoners en bezoekers — gebouwd op eigen locatiefotografie, nabewerkt in Adobe Lightroom en opgemaakt in InDesign.",
    story: [
      "In plaats van stockbeeld of mockups ging ik zelf de straat op om architectuur, straatbeeld, onderwijs en groen in Drachten te fotograferen vanuit strakke composities en kikvorsperspectief.",
      "In Adobe Lightroom bracht ik het kleurenmateriaal samen in een herkenbare cyaan-en-baksteentoon naast contrastrijk zwart-wit werk zoals Medisch Centrum De Poort, en verwerkte dit in InDesign tot een handzaam boek met primaire kleurvlakken als openingsritme.",
    ],
    plates: [
      {
        caption: "Spread — Zorg & Leven (zwart-wit architectuur, Medisch Centrum De Poort)",
        imageSrc: "/projects/drachten/spread-zorg.jpg",
        layout: "full",
        fit: "cover",
      },
      {
        caption: "Spread — Onderwijs (kleurgrading en straatbeeld)",
        imageSrc: "/projects/drachten/spread-onderwijs.jpg",
        layout: "full",
        fit: "cover",
      },
      {
        caption: "Detailfoto — Kikvorsperspectief op staalconstructie en lucht",
        imageSrc: "/projects/drachten/foto-reuzenrad.jpg",
        layout: "half",
        fit: "cover",
        aspect: "portrait",
      },
      {
        caption: "Detailfoto — Tegenlicht en silhouet uit het hoofdstuk Nieuwe Ogen",
        imageSrc: "/projects/drachten/foto-bomen.jpg",
        layout: "half",
        fit: "cover",
        aspect: "portrait",
      },
      {
        caption: "Spread — Water & Groen (reflectie en contrast)",
        imageSrc: "/projects/drachten/spread-water.jpg",
        layout: "full",
        fit: "cover",
      },
      {
        caption: "Openings-spread — Colofon en primaire kleurvlakken",
        imageSrc: "/projects/drachten/spread-titel.jpg",
        layout: "full",
        fit: "contain",
      },
    ],
  },
  {
    slug: "movefit-promo",
    title: "MoveFit Promo",
    subtitle: "Korte promovideo met UI-data-overlays en strakke montage",
    year: "2026",
    category: "Motion",
    projectType: "Schoolproject",
    course: "Video & Motion Design",
    role: "Montage, color grading & UI-motion overlays",
    tools: ["Premiere Pro", "After Effects"],
    imageSrc: "/projects/movefit/poster.jpg",
    videoSrc: "/projects/movefit/promo.mp4",
    coverAspect: "landscape",
    lead: "Een korte, ritmische promovideo van 12 seconden voor de fitness-app MoveFit, waarin donkere gymbeelden worden gecombineerd met live UI-data en merktypografie.",
    story: [
      "Het doel was om in een paar seconden de sfeer en functie van MoveFit over te brengen: sets loggen, progressie bijhouden en PR's direct zichtbaar maken in beeld.",
      "Door het donkere kleurpalet van de beelden te koppelen aan het heldere blauw en wit uit het MoveFit-logo blijft de interface-overlay strak leesbaar over de actie heen.",
    ],
    plates: [
      {
        caption: "Volledige promovideo (1080p, met geluid)",
        imageSrc: "/projects/movefit/poster.jpg",
        videoSrc: "/projects/movefit/promo.mp4",
        layout: "full",
        fit: "cover",
      },
      {
        caption: "Still — 'Log elke set' typografie over actiebeeld",
        imageSrc: "/projects/movefit/still-set.jpg",
        layout: "half",
        fit: "cover",
      },
      {
        caption: "Still — MoveFit intro- en eindbeeldmerk",
        imageSrc: "/projects/movefit/still-logo.jpg",
        layout: "half",
        fit: "cover",
      },
    ],
  },
];

export const categories: ("Alles" | ProjectCategory)[] = [
  "Alles",
  "Identiteit",
  "Print",
  "Digitaal",
  "Motion",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
