export type Language = 'da' | 'en';

export interface ProjectDocument {
  category?: string;
  items: {
    label: string;
    href: string;
  }[];
}

export interface ProjectItem {
  id: string;
  period: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  fullDescription: Record<Language, string>;
  highlights: Record<Language, string[]>;
  /**
   * Tilføj billeder her når Farzana sender dem, f.eks. '/projects/projekt-1.jpg'
   * (læg billedfilerne i mappen public/projects/).
   */
  images: string[];
  /**
   * Tilføj PDF-dokumenter eller rapporter her, f.eks. '/projects/policy-brief.pdf'
   */
  documents: ProjectDocument[];
  /**
   * Sæt til false når projektet har fuldt materiale, billeder og dokumenter klar.
   */
  comingSoon?: boolean;
  /**
   * Visuel accent til kortets header når der endnu ikke er tilføjet projektbilleder.
   */
  theme: 'teal' | 'slate' | 'indigo';
}

/**
 * PROJEKTER — klar til opdatering når Farzana sender sit projektmateriale.
 * De 3 kort nedenfor bygger direkte på de forsknings- og praktikprojekter, der fremgår af hendes CV.
 */
export const projects: ProjectItem[] = [
  {
    id: 'nis2-iot-governance',
    period: {
      da: 'Praktik- & Forskningsprojekt · 2026',
      en: 'Internship & Research Project · 2026',
    },
    title: {
      da: 'Cybersecurity Governance i Internet of Things (EU & Danmark)',
      en: 'Cybersecurity Governance in the Internet of Things (EU & Denmark)',
    },
    summary: {
      da: 'Kortlægning af EU- og danske cybersikkerhedskrav (NIS2) samt internationale tekniske standarder for grænseoverskridende IoT-aktiviteter.',
      en: 'Mapping EU and Danish cybersecurity requirements (NIS2) and relevant international technical standards for cross-border IoT activities.',
    },
    fullDescription: {
      da: 'Forskningsprojekt gennemført i forbindelse med praktikopholdet hos Strategys ApS og kandidatuddannelsen på Roskilde Universitet. Projektet undersøger samspillet mellem EU-regulering (NIS2), danske myndigheders roller og internationale standardiseringsorganisationer for virksomheder, der opererer med IoT på tværs af landegrænser. Fuldt materiale og dokumenter tilføjes snart.',
      en: 'Internship research project conducted in collaboration with Strategys ApS and the MSc programme at Roskilde University. The project examines the interplay between EU cybersecurity regulation (NIS2), Danish public authorities, and international standard-setting organisations for cross-border IoT activities. Full materials and documents will be uploaded soon.',
    },
    highlights: {
      da: [
        'Regulatorisk kortlægning af NIS2 i EU- og dansk kontekst',
        'Analyse af offentlige myndigheder og standardiseringsorganer',
        'Praktisk forretningsresearch for Nordic IoT ApS',
      ],
      en: [
        'Regulatory mapping of NIS2 in the EU and Danish context',
        'Role analysis of public authorities and standard-setting bodies',
        'Applied business research supporting Nordic IoT ApS',
      ],
    },
    images: [],
    documents: [],
    comingSoon: true,
    theme: 'teal',
  },
  {
    id: 'afghanistan-girls-education-policy-brief',
    period: {
      da: 'Policy Brief · Roskilde Universitet',
      en: 'Policy Brief · Roskilde University',
    },
    title: {
      da: 'Uddannelsesmæssig Eksklusion af Piger i Afghanistan',
      en: 'Educational Exclusion of Girls in Afghanistan',
    },
    summary: {
      da: 'Policy brief med fokus på strukturelle barrierer for pigers adgang til uddannelse samt konkrete politiske anbefalinger i international kontekst.',
      en: 'Policy brief examining structural barriers to girls’ access to education alongside actionable policy recommendations in an international context.',
    },
    fullDescription: {
      da: 'Udarbejdet som en del af kandidatstudiet i International Politics and Governance ved Roskilde Universitet. Analysen belyser strukturelle og politiske barrierer bag eksklusionen af piger fra uddannelsessystemet i Afghanistan og formulerer målrettede anbefalinger til internationale aktører og NGO’er. PDF og bilag tilføjes snart.',
      en: 'Authored as part of the MSc in International Politics and Governance at Roskilde University. The brief analyses structural and political barriers behind the educational exclusion of girls in Afghanistan and formulates targeted recommendations for international organisations and NGOs. PDF and supporting materials coming soon.',
    },
    highlights: {
      da: [
        'Kvalitativ policy-analyse og strukturel barrierekortlægning',
        'Handlingsorienterede anbefalinger til NGO’er og donorer',
        'Flersproget kildearbejde på persisk/dari og engelsk',
      ],
      en: [
        'Qualitative policy analysis and structural barrier mapping',
        'Actionable recommendations for NGOs and international donors',
        'Multilingual source analysis in Persian/Dari and English',
      ],
    },
    images: [],
    documents: [],
    comingSoon: true,
    theme: 'slate',
  },
  {
    id: 'vsme-international-stakeholder-mapping',
    period: {
      da: 'Praktik · Strategys ApS',
      en: 'Internship · Strategys ApS',
    },
    title: {
      da: 'Frivillig Bæredygtighedsrapportering (VSME) & Partnerresearch',
      en: 'Voluntary Sustainability Reporting (VSME) & Partner Research',
    },
    summary: {
      da: 'Desk research til identifikation af internationale forretningspartnere samt research om frivillig bæredygtighedsrapportering for SMV’er (VSME).',
      en: 'Desk research identifying potential international business partners alongside research on voluntary sustainability reporting for SMEs (VSME).',
    },
    fullDescription: {
      da: 'Gennemført under praktikforløbet som Research & Analysis Intern hos Strategys ApS. Arbejdet omfattede systematisk informationsvurdering af virksomheder og produkter for Nordic IoT ApS samt understøttelse af research om VSME-rammeværket for små og mellemstore virksomheder. Yderligere projektbeskrivelser tilføjes snart.',
      en: 'Carried out during the Research & Analysis Internship at Strategys ApS. Included structured desk research assessing international business partners and product portfolios for Nordic IoT ApS, alongside research supporting voluntary sustainability reporting standards for SMEs (VSME). Additional details coming soon.',
    },
    highlights: {
      da: [
        'International markeds- og interessentkortlægning',
        'Research i VSME-bæredygtighedsrapportering for SMV’er',
        'Struktureret dokumentation og beslutningsstøtte',
      ],
      en: [
        'International market and stakeholder mapping',
        'Research into VSME sustainability reporting for SMEs',
        'Structured documentation and decision support',
      ],
    },
    images: [],
    documents: [],
    comingSoon: true,
    theme: 'indigo',
  },
];
