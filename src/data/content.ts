import { Language } from './projects';

export const profile = {
  name: 'Farzana Ba Ali',
  initials: 'FB',
  /**
   * Læg evt. et portrætbillede i public/profile.jpg — hjemmesiden viser det automatisk
   * og falder ellers elegant tilbage på hendes monogram (FB).
   */
  photoUrl: '/profile.jpg',
  cvUrl: '/Farzana_Ba_Ali_CV.pdf',
  email: 'Farzanahsbf16@gmail.com',
  phoneDisplay: '+45 60 48 09 89',
  phoneHref: '+4560480989',
  location: {
    da: 'Odense NØ, Danmark',
    en: 'Odense NØ, Denmark',
  },
  linkedinLabel: 'Farzana Ba Ali',
  /**
   * Indsæt evt. hendes direkte LinkedIn-profil-URL her når den er klar.
   */
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Farzana%20Ba%20Ali',
};

export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  badge: string;
  badgeType: 'current' | 'internship' | 'completed' | 'experience';
  summary: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  icon: 'FileText' | 'Search' | 'Globe' | 'Languages' | 'ClipboardCheck' | 'Users';
  title: string;
  items: string[];
}

export interface QuoteItem {
  text: string;
  author: string;
}

export interface SiteContent {
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
  };
  hero: {
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
  };
  about: {
    title: string;
    cards: {
      education: { title: string; text: string };
      focus: { title: string; text: string };
      strengths: { title: string; text: string };
    };
    bioHeading: string;
    bioParagraphs: string[];
    resumeHeading: string;
    resumeParagraphs: string[];
    volunteeringHeading: string;
    volunteeringItems: { role: string; org: string; period: string; desc: string }[];
    interestsHeading: string;
    interests: string[];
  };
  timeline: {
    title: string;
    keyTopicsLabel: string;
    items: TimelineItem[];
  };
  projectsSection: {
    title: string;
    comingSoonBadge: string;
    readMore: string;
    moreComing: string;
    modal: {
      close: string;
      highlightsTitle: string;
      documentsTitle: string;
      noMediaTitle: string;
      noMediaText: string;
      prevImage: string;
      nextImage: string;
    };
  };
  skills: {
    title: string;
    categories: SkillCategory[];
    bannerTitle: string;
    bannerText: string;
  };
  quotes: QuoteItem[];
  contact: {
    title: string;
    leftHeading: string;
    leftIntro: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    linkedinLabel: string;
    cvButton: string;
    formHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    sentNotice: string;
  };
  footer: string;
}

export const siteContent: Record<Language, SiteContent> = {
  da: {
    nav: {
      home: 'Hjem',
      about: 'Om Mig',
      experience: 'Erfaring & Uddannelse',
      projects: 'Projekter',
      skills: 'Kompetencer',
      contact: 'Kontakt',
    },
    hero: {
      role: 'Kandidatstuderende i International Politics & Governance',
      tagline:
        'Erfaren i flersproget research, policy-analyse, regulatorisk kortlægning og internationalt samarbejde — med fokus på hvordan politik og rådgivning omsættes til praksis.',
      ctaProjects: 'Se Mine Projekter',
      ctaContact: 'Kontakt Mig',
    },
    about: {
      title: 'Om Mig',
      cards: {
        education: {
          title: 'Uddannelse',
          text: 'MSc i International Politics & Governance ved Roskilde Universitet, samt MA og BSc i International Relations fra Ankara.',
        },
        focus: {
          title: 'Fokus',
          text: 'Humanitær politik, global governance, EU- og dansk cybersikkerhed (NIS2), VSME samt international interessentkortlægning.',
        },
        strengths: {
          title: 'Kompetencer',
          text: 'Flersproget research på 4 sprog (persisk/dari, engelsk, tyrkisk og dansk), analytisk formidling og struktureret projektkoordinering.',
        },
      },
      bioHeading: 'Om mig',
      bioParagraphs: [
        'Jeg er kandidatstuderende i International Politics and Governance ved Roskilde Universitet med en stærk interesse for humanitær politik, internationalt samarbejde og global governance. Gennem både mine akademiske studier i Danmark og Tyrkiet samt praktisk research- og koordineringserfaring har jeg opbygget en solid analytisk værktøjskasse.',
        'Jeg trives i krydsfeltet mellem politik, regulering og praksis — fra kortlægning af EU- og danske cybersikkerhedskrav (NIS2) og frivillig bæredygtighedsrapportering (VSME) til kvalitative analyser og policy briefs om internationale og humanitære problemstillinger.',
        'Ved siden af studiet har jeg engageret mig som frivillig hos Blå Kors Genbrug og Dansk Røde Kors i Odense. Jeg værdsætter samarbejde, grundighed og muligheden for at bidrage til meningsfulde projekter i både virksomheder, organisationer og NGO’er.',
      ],
      resumeHeading: 'Resumé',
      resumeParagraphs: [
        'Som Research & Analysis Intern hos Strategys ApS har jeg udført desk research for Nordic IoT ApS, kortlagt EU- og danske NIS2-krav samt internationale tekniske standarder og understøttet research om VSME-bæredygtighedsrapportering for SMV’er.',
        'Tidligere har jeg arbejdet som Project Coordinator hos ZeerSign i Kabul med ansvar for koordinering af opgaver, tidsplaner og dokumentation, samt som Research Intern ved både Center for Iranian Studies (IRAM) og Center for Eurasian Studies (AVIM) i Ankara, hvor jeg udarbejdede flersprogede analyser på persisk, tyrkisk og engelsk.',
        'Med en international baggrund, stærke sprogkundskaber og en struktureret arbejdsform søger jeg muligheder, hvor jeg kan bidrage med analyse, research, regulatorisk overblik og projektstøtte.',
      ],
      volunteeringHeading: 'Frivilligt arbejde',
      volunteeringItems: [
        {
          role: 'Frivillig',
          org: 'Blå Kors Genbrug, Odense',
          period: 'Mar 2024 – Jun 2024',
          desc: 'Bidrog til den daglige drift i genbrugsbutik til støtte for sociale initiativer og udsatte grupper.',
        },
        {
          role: 'Indsamlingsfrivillig',
          org: 'Dansk Røde Kors, Odense',
          period: 'Årlige kampagner',
          desc: 'Deltagelse som frivillig i årlige landsindsamlinger til fordel for humanitært arbejde.',
        },
      ],
      interestsHeading: 'Interesseområder',
      interests: [
        'Humanitær politik',
        'Internationale organisationer',
        'NGO’er',
        'Global governance',
        'FN-systemet',
        'EU-regulering & NIS2',
      ],
    },
    timeline: {
      title: 'Erfaring & Uddannelse',
      keyTopicsLabel: 'Nøgleopgaver & fokusområder:',
      items: [
        {
          id: 'strategys',
          title: 'Research & Analysis Intern',
          organization: 'Strategys ApS · Danmark',
          period: 'Sep 2026 – Dec 2026',
          badge: 'Praktik',
          badgeType: 'internship',
          summary:
            'Analyse- og researchpraktik med fokus på international partnerresearch, regulatorisk kortlægning og bæredygtighedsrapportering.',
          highlights: [
            'Udførte desk research for Nordic IoT ApS for at identificere internationale forretningspartnere og vurdere virksomheds- og produktinformation.',
            'Kortlagde EU- og danske cybersikkerhedskrav (NIS2) samt relevante internationale tekniske standarder for grænseoverskridende IoT-aktiviteter.',
            'Gennemgik offentlige myndigheders og standardiseringsorganisationers roller og strukturerede resultater til forretningsstøtte.',
            'Understøttede research om frivillig bæredygtighedsrapportering for SMV’er (VSME).',
          ],
        },
        {
          id: 'ruc-msc',
          title: 'MSc i International Politics and Governance',
          organization: 'Roskilde Universitet · Danmark',
          period: 'Sep 2025 – Nu',
          badge: 'Igangværende',
          badgeType: 'current',
          summary:
            'Kandidatuddannelse med fokus på global governance, internationalt samarbejde, policy-analyse og komparativ politik.',
          highlights: [
            'Global governance, internationalt samarbejde, policy-analyse og komparativ politik.',
            'Praktik-forskningsprojekt: Cybersecurity Governance in the Internet of Things – the EU and Danish context.',
            'Policy brief: Educational exclusion of girls in Afghanistan – strukturelle barrierer og politiske anbefalinger.',
          ],
        },
        {
          id: 'odense-prep',
          title: 'GIF, Danskuddannelse & Erfaring i Danmark',
          organization: 'HF & VUC Fyn / AOF Job og Dansk · Odense',
          period: 'Okt 2022 – Jun 2025',
          badge: 'Gennemført',
          badgeType: 'completed',
          summary:
            'Gymnasialt indslusningsforløb (GIF) og intensiv danskuddannelse kombineret med studiejob og frivilligt engagement i Odense.',
          highlights: [
            'One-Year Upper Secondary Programme (GIF), HF & VUC Fyn, Odense (Aug 2024 – Jun 2025).',
            'Danskuddannelse, AOF Job og Dansk, Odense (Okt 2022 – Jun 2024).',
            'Service- og driftserfaring hos Masala Corner ApS (2023–2024) og FK Distribution (2022–2023).',
          ],
        },
        {
          id: 'zeersign',
          title: 'Project Coordinator',
          organization: 'ZeerSign · Kabul, Afghanistan',
          period: 'Apr 2019 – Mar 2020',
          badge: 'Erfaring',
          badgeType: 'experience',
          summary:
            'Projektkoordinering, tidsplanlægning og struktureret administrativ understøttelse i tværfaglige teams.',
          highlights: [
            'Understøttede koordinering af opgaver, tidsplaner og løbende kommunikation.',
            'Bistod med dokumentation, rapportering og administrative arbejdsgange.',
            'Arbejdede med struktureret information og dokumentation i teammiljøer.',
          ],
        },
        {
          id: 'hacettepe-iram',
          title: 'MA i International Relations & Research Intern (IRAM)',
          organization: 'Hacettepe University & Center for Iranian Studies · Ankara, Tyrkiet',
          period: 'Feb 2017 – Jul 2018',
          badge: 'Gennemført',
          badgeType: 'completed',
          summary:
            'Kandidatstudier i internationale relationer kombineret med flersproget policy-research ved IRAM samt salgsarbejde ved Kırmızı Beyaz Sanat Galerisi.',
          highlights: [
            'MA i International Relations, Hacettepe University, Ankara (Feb 2017 – Jul 2018).',
            'Research Intern hos IRAM (Okt 2017 – Jun 2018): Kvalitativ og flersproget research på persisk, tyrkisk og engelsk.',
            'Udarbejdede korte analytiske rapporter og opsummeringer af centrale politiske udviklinger.',
          ],
        },
        {
          id: 'ankara-avim',
          title: 'BSc i International Relations & Research Intern (AVIM)',
          organization: 'Ankara University & Center for Eurasian Studies · Ankara, Tyrkiet',
          period: 'Sep 2012 – Jul 2016',
          badge: 'Gennemført',
          badgeType: 'completed',
          summary:
            'Bacheloruddannelse i internationale relationer samt forskningspraktik med fokus på regional sikkerhed og internationale forhold.',
          highlights: [
            'BSc i International Relations, Ankara University, Tyrkiet (Sep 2012 – Jul 2016).',
            'Research Intern hos AVIM (Sep 2015 – Feb 2016): Research i post-2014 Afghanistan og sikkerhedspolitiske spørgsmål.',
            'Understøttede research i internationale udviklinger og regionale forhold, særligt i Kaukasus.',
          ],
        },
      ],
    },
    projectsSection: {
      title: 'Mine Projekter',
      comingSoonBadge: 'Materiale på vej',
      readMore: 'Læs mere om projektet',
      moreComing: 'Flere projekter, rapporter og analyser tilføjes løbende...',
      modal: {
        close: 'Luk',
        highlightsTitle: 'Centrale fokusområder',
        documentsTitle: 'Dokumenter & Bilag',
        noMediaTitle: 'Fuldt projektmateriale afventes',
        noMediaText:
          'Billeder, præsentationer og PDF-dokumenter til dette projekt bliver tilføjet snart.',
        prevImage: 'Forrige billede',
        nextImage: 'Næste billede',
      },
    },
    skills: {
      title: 'Kompetencer',
      categories: [
        {
          id: 'policy',
          icon: 'FileText',
          title: 'Politik- & Regulatorisk Analyse',
          items: [
            'Policy-analyse og regulatorisk kortlægning',
            'EU- & dansk cybersikkerhed (NIS2)',
            'Frivillig bæredygtighedsrapportering (VSME)',
            'Offentlige myndigheder & standarder',
          ],
        },
        {
          id: 'research',
          icon: 'Search',
          title: 'Research & Analytisk Skrivning',
          items: [
            'Kvalitativ research og kildekritik',
            'Desk research & informationsvurdering',
            'Policy briefs og analytiske rapporter',
            'Struktureret dokumentation',
          ],
        },
        {
          id: 'international',
          icon: 'Globe',
          title: 'Internationalt & Globalt Fokus',
          items: [
            'International markeds- & interessentkortlægning',
            'Global governance & FN-systemet',
            'Humanitær politik & NGO-samarbejde',
            'Komparativ og regional politik',
          ],
        },
        {
          id: 'languages',
          icon: 'Languages',
          title: 'Sprogkompetencer',
          items: [
            'Persisk / Dari — Modersmål',
            'Engelsk — Flydende',
            'Tyrkisk — Avanceret',
            'Dansk — Grundlæggende arbejdssprog',
          ],
        },
        {
          id: 'coordination',
          icon: 'ClipboardCheck',
          title: 'Koordinering & Administration',
          items: [
            'Projektkoordinering & tidsplaner',
            'Rapportering og administrative processer',
            'Microsoft Office (Word, PowerPoint, Excel)',
            'Outlook & struktureret vidensdeling',
          ],
        },
        {
          id: 'collaboration',
          icon: 'Users',
          title: 'Samarbejde & Engagement',
          items: [
            'Kommunikation og tværkulturelt samarbejde',
            'Teamwork i internationale miljøer',
            'Frivilligt arbejde (Blå Kors & Røde Kors)',
            'Omstillingsparathed og kundeservice',
          ],
        },
      ],
      bannerTitle: 'Kontinuerlig Udvikling',
      bannerText:
        'Gennem mit kandidatstudie på Roskilde Universitet, praktiske analyseopgaver og løbende sproglig udvikling i dansk arbejder jeg målrettet på at kombinere solid akademisk indsigt med konkret værdi for virksomheder og internationale organisationer.',
    },
    quotes: [
      {
        text: '“More than ever before in human history, we share a common destiny. We can master it only if we face it together.”',
        author: '— Kofi Annan',
      },
      {
        text: '“It isn’t enough to talk about peace. One must believe in it. And it isn’t enough to believe in it. One must work at it.”',
        author: '— Eleanor Roosevelt',
      },
      {
        text: '“Education is the most powerful weapon which you can use to change the world.”',
        author: '— Nelson Mandela',
      },
    ],
    contact: {
      title: 'Kontakt',
      leftHeading: 'Få Fat i Mig',
      leftIntro:
        'Er I på udkig efter en engageret analytiker, research-assistent, projektkoordinator eller praktikant? I er meget velkomne til at kontakte mig — jeg stiller gerne op til en uforpligtende samtale.',
      emailLabel: 'Email',
      phoneLabel: 'Telefon',
      locationLabel: 'Lokation',
      linkedinLabel: 'LinkedIn',
      cvButton: 'Åbn mit CV (PDF)',
      formHeading: 'Send en Besked',
      nameLabel: 'Navn',
      namePlaceholder: 'Dit navn',
      emailInputLabel: 'Email',
      emailPlaceholder: 'din@email.dk',
      messageLabel: 'Besked',
      messagePlaceholder: 'Skriv din besked her...',
      submitButton: 'Send Besked',
      sentNotice:
        'Dit mailprogram åbnes med beskeden klar til afsendelse til Farzanahsbf16@gmail.com.',
    },
    footer: '© 2026 Farzana Ba Ali — International Politics & Governance. Alle rettigheder forbeholdes.',
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Me',
      experience: 'Experience & Education',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      role: 'MSc Student in International Politics & Governance',
      tagline:
        'Experienced in multilingual research, policy analysis, regulatory mapping, and international cooperation — focused on translating policy and advocacy into practice.',
      ctaProjects: 'View My Projects',
      ctaContact: 'Contact Me',
    },
    about: {
      title: 'About Me',
      cards: {
        education: {
          title: 'Education',
          text: 'MSc in International Politics & Governance at Roskilde University, plus MA and BSc in International Relations from Ankara.',
        },
        focus: {
          title: 'Focus',
          text: 'Humanitarian policy, global governance, EU & Danish cybersecurity (NIS2), VSME reporting, and international stakeholder mapping.',
        },
        strengths: {
          title: 'Strengths',
          text: 'Multilingual research across 4 languages (Persian/Dari, English, Turkish, Danish), analytical writing, and structured coordination.',
        },
      },
      bioHeading: 'About me',
      bioParagraphs: [
        'I am a Master’s student in International Politics and Governance at Roskilde University with a strong interest in humanitarian policy, international cooperation, and global governance. Across my academic studies in Denmark and Turkey and my practical research experience, I have developed a rigorous analytical foundation.',
        'I thrive at the intersection of policy, regulation, and practice — from mapping EU and Danish cybersecurity requirements (NIS2) and voluntary sustainability reporting (VSME) to qualitative research and policy briefs addressing international and humanitarian challenges.',
        'Alongside my studies, I have volunteered with Blå Kors Genbrug and the Danish Red Cross in Odense. I value structured collaboration, thoroughness, and contributing to meaningful initiatives across companies, public institutions, and NGOs.',
      ],
      resumeHeading: 'Summary',
      resumeParagraphs: [
        'As a Research & Analysis Intern at Strategys ApS, I conducted desk research for Nordic IoT ApS, mapped EU and Danish NIS2 cybersecurity requirements and international technical standards, and supported research on voluntary sustainability reporting for SMEs (VSME).',
        'Previously, I worked as a Project Coordinator at ZeerSign in Kabul coordinating tasks, timelines, and documentation, and completed research internships at both the Center for Iranian Studies (IRAM) and the Center for Eurasian Studies (AVIM) in Ankara, conducting multilingual qualitative research in Persian, Turkish, and English.',
        'With an international background, strong multilingual research capabilities, and a structured working style, I am eager to contribute to policy analysis, research, regulatory mapping, and project coordination.',
      ],
      volunteeringHeading: 'Volunteering',
      volunteeringItems: [
        {
          role: 'Volunteer',
          org: 'Blå Kors Genbrug, Odense',
          period: 'Mar 2024 – Jun 2024',
          desc: 'Contributed to daily operations in a second-hand store supporting social initiatives and vulnerable groups.',
        },
        {
          role: 'Fundraising Volunteer',
          org: 'Danish Red Cross, Odense',
          period: 'Annual campaigns',
          desc: 'Volunteered in annual national fundraising campaigns supporting humanitarian relief.',
        },
      ],
      interestsHeading: 'Areas of Interest',
      interests: [
        'Humanitarian policy',
        'International organisations',
        'NGOs',
        'Global governance',
        'The UN system',
        'EU regulation & NIS2',
      ],
    },
    timeline: {
      title: 'Experience & Education',
      keyTopicsLabel: 'Key responsibilities & focus areas:',
      items: [
        {
          id: 'strategys',
          title: 'Research and Analysis Intern',
          organization: 'Strategys ApS · Denmark',
          period: 'Sep 2026 – Dec 2026',
          badge: 'Internship',
          badgeType: 'internship',
          summary:
            'Research and analysis internship focusing on international business partner research, regulatory mapping, and sustainability reporting.',
          highlights: [
            'Conducted desk research for Nordic IoT ApS to identify potential international business partners and assess publicly available company and product information.',
            'Mapped EU and Danish cybersecurity requirements (NIS2) and relevant international technical standards for cross-border IoT activities.',
            'Reviewed the roles of public authorities and standard-setting organisations, and organised findings to support business research.',
            'Supported research on voluntary sustainability reporting for SMEs (VSME).',
          ],
        },
        {
          id: 'ruc-msc',
          title: 'MSc in International Politics and Governance',
          organization: 'Roskilde University · Denmark',
          period: 'Sep 2025 – Present',
          badge: 'In Progress',
          badgeType: 'current',
          summary:
            'Graduate studies centred on global governance, international cooperation, policy analysis, and comparative politics.',
          highlights: [
            'Global governance, international cooperation, policy analysis, and comparative politics.',
            'Internship research project: Cybersecurity Governance in the Internet of Things – the EU and Danish context.',
            'Policy brief: Educational exclusion of girls in Afghanistan, examining structural barriers and policy recommendations.',
          ],
        },
        {
          id: 'odense-prep',
          title: 'GIF, Danish Language School & Experience in Denmark',
          organization: 'HF & VUC Fyn / AOF Job og Dansk · Odense',
          period: 'Oct 2022 – Jun 2025',
          badge: 'Completed',
          badgeType: 'completed',
          summary:
            'Upper secondary bridging programme (GIF) and intensive Danish language training alongside part-time work and volunteering in Odense.',
          highlights: [
            'One-Year Upper Secondary Programme (GIF), HF & VUC Fyn, Odense (Aug 2024 – Jun 2025).',
            'Danish Language School, AOF Job og Dansk, Odense (Oct 2022 – Jun 2024).',
            'Customer service and operations roles at Masala Corner ApS (2023–2024) and FK Distribution (2022–2023).',
          ],
        },
        {
          id: 'zeersign',
          title: 'Project Coordinator',
          organization: 'ZeerSign · Kabul, Afghanistan',
          period: 'Apr 2019 – Mar 2020',
          badge: 'Experience',
          badgeType: 'experience',
          summary:
            'Coordinating tasks, timelines, documentation, and administrative workflows in collaborative team settings.',
          highlights: [
            'Supported coordination of tasks, timelines, and communication.',
            'Assisted with documentation, reporting, and administrative processes.',
            'Worked with structured information and documentation in team settings.',
          ],
        },
        {
          id: 'hacettepe-iram',
          title: 'MA in International Relations & Research Intern (IRAM)',
          organization: 'Hacettepe University & Center for Iranian Studies · Ankara, Turkey',
          period: 'Feb 2017 – Jul 2018',
          badge: 'Completed',
          badgeType: 'completed',
          summary:
            'Master’s studies in International Relations paired with multilingual qualitative research at IRAM and retail experience at Kırmızı Beyaz Sanat Galerisi.',
          highlights: [
            'MA in International Relations, Hacettepe University, Ankara (Feb 2017 – Jul 2018).',
            'Research Intern at IRAM (Oct 2017 – Jun 2018): Qualitative and multilingual research in Persian, Turkish, and English.',
            'Wrote short analytical reports and summaries of key policy developments.',
          ],
        },
        {
          id: 'ankara-avim',
          title: 'BSc in International Relations & Research Intern (AVIM)',
          organization: 'Ankara University & Center for Eurasian Studies · Ankara, Turkey',
          period: 'Sep 2012 – Jul 2016',
          badge: 'Completed',
          badgeType: 'completed',
          summary:
            'Bachelor’s degree in International Relations combined with regional security and international affairs research.',
          highlights: [
            'BSc in International Relations, Ankara University, Turkey (Sep 2012 – Jul 2016).',
            'Research Intern at AVIM (Sep 2015 – Feb 2016): Researched post-2014 Afghanistan and security issues.',
            'Supported research on international developments and regional affairs, particularly in the Caucasus.',
          ],
        },
      ],
    },
    projectsSection: {
      title: 'My Projects',
      comingSoonBadge: 'Materials Coming Soon',
      readMore: 'Read more about project',
      moreComing: 'More projects, briefs, and analyses coming soon...',
      modal: {
        close: 'Close',
        highlightsTitle: 'Key Focus Areas',
        documentsTitle: 'Documents & Attachments',
        noMediaTitle: 'Full project materials pending',
        noMediaText:
          'Visuals, presentations, and PDF reports for this project will be added shortly.',
        prevImage: 'Previous image',
        nextImage: 'Next image',
      },
    },
    skills: {
      title: 'Skills',
      categories: [
        {
          id: 'policy',
          icon: 'FileText',
          title: 'Policy & Regulatory Analysis',
          items: [
            'Policy & regulatory mapping',
            'EU & Danish cybersecurity (NIS2)',
            'Voluntary SME sustainability reporting (VSME)',
            'Public authorities & technical standards',
          ],
        },
        {
          id: 'research',
          icon: 'Search',
          title: 'Research & Analytical Writing',
          items: [
            'Qualitative research & source evaluation',
            'Desk research & information assessment',
            'Policy briefs & analytical summaries',
            'Structured research documentation',
          ],
        },
        {
          id: 'international',
          icon: 'Globe',
          title: 'International & Global Focus',
          items: [
            'International market & stakeholder mapping',
            'Global governance & the UN system',
            'Humanitarian policy & NGOs',
            'Comparative & regional politics',
          ],
        },
        {
          id: 'languages',
          icon: 'Languages',
          title: 'Languages',
          items: [
            'Persian / Dari — Native',
            'English — Fluent',
            'Turkish — Advanced',
            'Danish — Basic working proficiency',
          ],
        },
        {
          id: 'coordination',
          icon: 'ClipboardCheck',
          title: 'Coordination & Administration',
          items: [
            'Project coordination & timelines',
            'Reporting & administrative processes',
            'Microsoft Office (Word, PowerPoint, basic Excel)',
            'Outlook & structured knowledge management',
          ],
        },
        {
          id: 'collaboration',
          icon: 'Users',
          title: 'Collaboration & Engagement',
          items: [
            'Communication & cross-cultural teamwork',
            'Collaborative international environments',
            'Volunteering (Blå Kors & Danish Red Cross)',
            'Adaptability & customer service',
          ],
        },
      ],
      bannerTitle: 'Continuous Development',
      bannerText:
        'Through my Master’s studies at Roskilde University, hands-on policy and business research, and ongoing Danish language development, I continuously bridge academic depth with practical value for organisations and companies.',
    },
    quotes: [
      {
        text: '“More than ever before in human history, we share a common destiny. We can master it only if we face it together.”',
        author: '— Kofi Annan',
      },
      {
        text: '“It isn’t enough to talk about peace. One must believe in it. And it isn’t enough to believe in it. One must work at it.”',
        author: '— Eleanor Roosevelt',
      },
      {
        text: '“Education is the most powerful weapon which you can use to change the world.”',
        author: '— Nelson Mandela',
      },
    ],
    contact: {
      title: 'Contact',
      leftHeading: 'Get in Touch',
      leftIntro:
        'Looking for a dedicated policy analyst, research assistant, project coordinator, or intern? Feel free to reach out — I am always happy to connect for an introductory conversation.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      linkedinLabel: 'LinkedIn',
      cvButton: 'Open my CV (PDF)',
      formHeading: 'Send a Message',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailInputLabel: 'Email',
      emailPlaceholder: 'your@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      submitButton: 'Send Message',
      sentNotice:
        'Your email client will open with your message ready to send to Farzanahsbf16@gmail.com.',
    },
    footer: '© 2026 Farzana Ba Ali — International Politics & Governance. All rights reserved.',
  },
};
