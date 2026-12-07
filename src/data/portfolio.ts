export type ProjectCategory = "Identiteit" | "Print" | "Digitaal";

export interface ProjectPlate {
  caption: string;
  imageSrc: string;
  /** Gebruik "contain" voor drukwerk, dielines of presentatiebladen zodat niets wordt afgesneden */
  fit?: "cover" | "contain";
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  course: string;
  role: string;
  tools: string[];
  imageSrc: string;
  /** Optionele URL voor live webprojecten */
  liveUrl?: string;
  accentColor: string;
  surfaceColor: string;
  summary: string;
  challenge: string;
  process: string;
  outcome: string;
  plates: ProjectPlate[];
}

export const portfolioProfile = {
  name: "Thijmen Koster",
  role: "Student Mediavormgeven",
  school: "Mediavormgeven — Portfolio",
  location: "Nederland",
  availability: "Beschikbaar voor stage & opdrachten",
  headline: "Vormgeven met rust, structuur en een scherp verhaal.",
  bio: "Ik ben Thijmen Koster, student Mediavormgeven. Ik ontwerp visuele identiteiten, verpakkingen, redactionele publicaties en moderne websites — van eerste schets en drukwerk-dieline tot live resultaat op het web.",
  email: "kosterthijmen@gmail.com",
  disciplines: [
    "Visuele Identiteit & Logo's",
    "Packaging & Dielines",
    "Editorial & Magazine Design",
    "Webdesign & AI-assisted Prototyping",
    "Campagne & Mockups",
  ],
  tools: [
    "Adobe Illustrator",
    "Adobe InDesign",
    "Adobe Photoshop",
    "Figma",
    "Next.js & AI Workflows",
  ],
  education: [
    {
      period: "Heden",
      title: "MBO Mediavormgeven",
      place: "Opleiding Mediavormgeven",
      detail:
        "Focus op merkidentiteit, typografie, drukwerk (packaging & magazines) en digitale media.",
    },
    {
      period: "2025 — 2026",
      title: "Praktijk- & Studio-opdrachten",
      place: "Eigen projecten & opdrachten",
      detail:
        "Van 8-weeks merktraject (BITE) en boutique hotel-huisstijl (The flying Pegasus) tot live webdesign (MedHemScience).",
    },
  ],
  socials: [
    { label: "E-mail", href: "mailto:kosterthijmen@gmail.com" },
    { label: "MedHemScience Live", href: "https://medhemscience-v3.vercel.app/" },
  ],
};

export const projects: Project[] = [
  {
    slug: "bite-chew-on-it",
    index: "01",
    title: "BITE.",
    subtitle:
      "Volledig merkconcept, verpakkings-dieline en campagne voor een minimalistisch kauwgommerk",
    year: "2025",
    category: "Identiteit",
    course: "Project Chew on It (Week 1–8)",
    role: "Onderzoek, Merkidentiteit, Packaging, Campagne & Webconcept",
    tools: ["Adobe Illustrator", "Adobe InDesign", "Photoshop"],
    imageSrc: "/projects/bite/poster-1.jpg",
    accentColor: "#141413",
    surfaceColor: "#EAE6DE",
    summary:
      "BITE. ('Leave a taste.') is een volwassen, minimalistisch kauwgommerk voor doelgroep Sem (22) — weg van felgekleurd supermarktsnoep, richting een herbruikbaar matzwart schuifblikje.",
    challenge:
      "Hoe zet je een alledaags product als kauwgom neer als een strak, serieus lifestyle-accessoire en houd je die identiteit consequent vol over verpakking, poster, social en web?",
    process:
      "In acht weken doorliep ik het hele traject: marktonderzoek, doelgroeppersona, moodboard, handmatige logoschetsen en vectorisatie. Ik beperkte het kleurenpalet bewust tot matzwart (#000000), wit (#FFFFFF) en staalgrijs (#8E8E93) met een strakke schreefloze typografie.",
    outcome:
      "Een samenhangend merk met mini-huisstijl, drukklaar verpakkingsontwerp (platte werktekening/dieline met ingrediënten en barcode), A-formaat campagneposter, Instagram-visual en webconcept.",
    plates: [
      {
        caption: "Mini-huisstijl: logo, kleurenpalet (#000000, #FFFFFF, #8E8E93) en typografie",
        imageSrc: "/projects/bite/huisstijl-1.jpg",
        fit: "contain",
      },
      {
        caption: "Packaging Dieline — drukklaar metalen schuifblikje (slider tin)",
        imageSrc: "/projects/bite/dieline-1.jpg",
        fit: "contain",
      },
      {
        caption: "Social media / Instagram-uiting in lijn met de campagne",
        imageSrc: "/projects/bite/instagram.jpg",
        fit: "contain",
      },
      {
        caption: "Webconcept voor BITE. — online presentatie en shop-opzet",
        imageSrc: "/projects/bite/webconcept-1.jpg",
        fit: "contain",
      },
      {
        caption: "Vooronderzoek: Moodboard voor sfeer, materiaal en uitstraling",
        imageSrc: "/projects/bite/moodboard.jpg",
        fit: "contain",
      },
      {
        caption: "Schetsfase: verkenning van logo- en beeldmerkvormen",
        imageSrc: "/projects/bite/logoschetsen.png",
        fit: "contain",
      },
      {
        caption: "Doelgroepprofiel & Persona — Sem (22)",
        imageSrc: "/projects/bite/persona.jpg",
        fit: "contain",
      },
    ],
  },
  {
    slug: "the-flying-pegasus",
    index: "02",
    title: "The flying Pegasus",
    subtitle:
      "Logo, kleurenpalet, menukaart en kledingmockups voor een boutique hotel & wellness",
    year: "2026",
    category: "Identiteit",
    course: "Skills Opdracht — Huisstijl & Vectorisatie",
    role: "Logo-ontwerp, Illustrator Vectorisatie, Print & Mockups",
    tools: ["Adobe Illustrator", "Adobe InDesign", "Photoshop"],
    imageSrc: "/projects/pegasus/mockup-polo.jpg",
    accentColor: "#7E74A8",
    surfaceColor: "#ECE9F3",
    summary:
      "Een verfijnde visuele identiteit voor The flying Pegasus (Boutique Hotel & Wellness), gericht op een rustige, verzorgde uitstraling voor de millennial-doelgroep (30–45).",
    challenge:
      "Een handgetekende Pegasus-schets omzetten naar een vloeiend, professioneel vectorlogo dat zowel verfijnd oogt op drukwerk als herkenbaar blijft op bedrijfskleding.",
    process:
      "Ik vectoriseerde het beeldmerk met strakke Bézier-curven in Illustrator en combineerde een zachte lavendel-hoofdkleur (#C6C0E1) met eikenhoutaccent (#B89B7A), saliegroen en antraciet. Voor de typografie koppelde ik Cormorant Garamond aan Lato Light.",
    outcome:
      "Een complete logopresentatie (hoofdlogo, monochrome en diapositieve variant), tweezijdige menukaart en realistische toepassingen op receptie-polo's en restaurant-schorten.",
    plates: [
      {
        caption: "Logopresentatie, varianten en kleurenpalet (lavendel, houtaccent, saliegroen, antraciet)",
        imageSrc: "/projects/pegasus/logo-presentatie-1.jpg",
        fit: "contain",
      },
      {
        caption: "Toepassing — Mockup restaurant-schort met geborduurd logo",
        imageSrc: "/projects/pegasus/mockup-schort.jpg",
        fit: "cover",
      },
      {
        caption: "Menukaart — voorzijde / lay-out in huisstijl",
        imageSrc: "/projects/pegasus/menukaart-1.jpg",
        fit: "contain",
      },
      {
        caption: "Menukaart — binnenzijde en typografische hiërarchie",
        imageSrc: "/projects/pegasus/menukaart-2.jpg",
        fit: "contain",
      },
    ],
  },
  {
    slug: "hygge-wintereditie",
    index: "03",
    title: "HYGGE — Wintereditie",
    subtitle:
      "Redactioneel lifestylemagazine met focus op rust, fotografie en typografisch ritme",
    year: "2026",
    category: "Print",
    course: "Editorial & Magazine Design",
    role: "Vormgeving & Art Direction (samen met Dennis Knapper)",
    tools: ["Adobe InDesign", "Photoshop"],
    imageSrc: "/projects/hygge/page-01.jpg",
    accentColor: "#9E2A2B",
    surfaceColor: "#EFECE6",
    summary:
      "De wintereditie van lifestylemagazine HYGGE: een redactionele uitgave rond warmte, rust en kleine geluksmomenten, opgebouwd met ruime marges en contrast tussen klassieke schreefletters en moderne fotografie.",
    challenge:
      "Verschillende rubrieken — van voorwoord en inhoudsopgave tot kort nieuws en een sfeervolle Chocomel-productshoot — samenbrengen in één rustig, samenhangend bladritme.",
    process:
      "Samen met Dennis Knapper ontwierp ik het basisraster, de omslag met zwart-wit portret en rood script-accent, en de eerste redactionele spreads met ruime witruimte en sprekende paginanummering.",
    outcome:
      "Een verzorgde magazine-opmaak in InDesign waarin typografie en fotografie elkaar versterken zonder dat de pagina's druk aanvoelen.",
    plates: [
      {
        caption: "Spread 01 — Voorwoord, colofon en genummerde inhoudsopgave",
        imageSrc: "/projects/hygge/page-02.jpg",
        fit: "contain",
      },
      {
        caption: "Spread 02 — Kort nieuws & Chocomel productshoot (fotografie: Melissa Sijbesma)",
        imageSrc: "/projects/hygge/page-03.jpg",
        fit: "contain",
      },
    ],
  },
  {
    slug: "medhemscience",
    index: "04",
    title: "MedHemScience",
    subtitle:
      "Moderne corporate website voor een medisch technologiebedrijf in Emmen (AI-assisted design & build)",
    year: "2026",
    category: "Digitaal",
    course: "Webdesign & AI-workflow",
    role: "Concept, Art Direction, Webdesign & AI-assisted Development",
    tools: ["Next.js", "Tailwind CSS", "AI-assisted Workflow", "Vercel"],
    imageSrc: "/projects/medhemscience/cover.jpg",
    liveUrl: "https://medhemscience-v3.vercel.app/",
    accentColor: "#1D4E89",
    surfaceColor: "#EAF0F6",
    summary:
      "Een heldere, vertrouwenwekkende website voor MedHemScience B.V. in Emmen — specialist in HemoFreeze® cryopreservatiezakken en medische cleanroom contract manufacturing (CMO).",
    challenge:
      "Complexe medische productie- en kwaliteitsinformatie (QA-to-QA, 600 mL & 1000 mL cryobags) vertalen naar een toegankelijke, moderne website met klinische rust en duidelijke call-to-actions.",
    process:
      "Ik combineerde eigen vormgevingskeuzes (strak verticaal raster, diep marineblauw, helder wit en gelaagde diagonale kleurbanden uit het logo) met moderne AI-tools om snel van ontwerp naar een werkende, live website op Vercel te komen.",
    outcome:
      "Een snelle, responsieve productie-website die direct online te bekijken is via Vercel.",
    plates: [
      {
        caption: "Desktop hero-sectie — 'Preserving Innovation, Advancing Quality' met diagonaal kleurverloop en kerncijfers",
        imageSrc: "/projects/medhemscience/cover.jpg",
        fit: "contain",
      },
    ],
  },
];

export const categories: ("Alles" | ProjectCategory)[] = [
  "Alles",
  "Identiteit",
  "Print",
  "Digitaal",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
