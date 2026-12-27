import { FormEvent, useEffect, useState } from 'react';
import {
  Globe,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Target,
  Award,
  BookOpen,
  Check,
  Calendar,
  FileText,
  Search,
  Languages,
  ClipboardCheck,
  Users,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  ShieldCheck,
  Scale,
  Briefcase,
  HeartHandshake,
  Clock,
} from 'lucide-react';
import { profile, siteContent, SkillCategory, TimelineItem } from './data/content';
import { Language, ProjectItem, projects } from './data/projects';
import { ProfileAvatar } from './components/ProfileAvatar';
import { Reveal } from './components/Reveal';
import { ProjectModal } from './components/ProjectModal';

const NAV_IDS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const;
type SectionId = (typeof NAV_IDS)[number];

function renderSkillIcon(icon: SkillCategory['icon']) {
  const cls = 'w-8 h-8 text-teal-600';
  switch (icon) {
    case 'FileText':
      return <FileText className={cls} />;
    case 'Search':
      return <Search className={cls} />;
    case 'Globe':
      return <Globe className={cls} />;
    case 'Languages':
      return <Languages className={cls} />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={cls} />;
    case 'Users':
      return <Users className={cls} />;
  }
}

function getBadgeStyle(type: TimelineItem['badgeType']) {
  switch (type) {
    case 'current':
      return 'bg-teal-100 text-teal-700';
    case 'internship':
      return 'bg-blue-100 text-blue-700';
    case 'experience':
      return 'bg-amber-100 text-amber-700';
    case 'completed':
    default:
      return 'bg-green-100 text-green-700';
  }
}

function getProjectBannerStyle(theme: ProjectItem['theme']) {
  switch (theme) {
    case 'teal':
      return {
        gradient: 'from-neutral-900 via-teal-950 to-neutral-900',
        Icon: ShieldCheck,
      };
    case 'slate':
      return {
        gradient: 'from-neutral-900 via-slate-800 to-neutral-900',
        Icon: Scale,
      };
    case 'indigo':
    default:
      return {
        gradient: 'from-neutral-900 via-cyan-950 to-neutral-900',
        Icon: Briefcase,
      };
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('da');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeQuote, setActiveQuote] = useState(0);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSent, setFormSent] = useState(false);

  const t = siteContent[lang];

  // Update document <html lang> when toggling language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Navbar background & active section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_IDS.length - 1; i >= 0; i--) {
        const id = NAV_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Rotating quote timer
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % t.quotes.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [t.quotes.length]);

  const scrollToSection = (id: SectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      lang === 'da'
        ? `Henvendelse fra ${formName || 'hjemmesiden'}`
        : `Inquiry from ${formName || 'portfolio website'}`
    );
    const body = encodeURIComponent(
      `${formMessage}\n\n---\n${t.contact.nameLabel}: ${formName}\n${t.contact.emailInputLabel}: ${formEmail}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Fixed Navigation Bar */}
      <nav
        className={`fixed top-0 w-full z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-neutral-900/95 backdrop-blur-sm shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand */}
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="flex items-center space-x-3 group focus:outline-none"
            >
              <Globe className="w-8 h-8 text-teal-400 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-white font-bold text-xl tracking-tight">
                {profile.name}
              </span>
            </button>

            {/* Desktop Nav Links + Language Switcher */}
            <div className="hidden md:flex items-center space-x-7">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative py-1 text-sm lg:text-base font-medium transition-colors group ${
                      isActive ? 'text-teal-400' : 'text-white hover:text-teal-300'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 bottom-0 w-full h-0.5 bg-teal-400 origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                );
              })}

              {/* Language Toggle */}
              <div
                className="flex items-center bg-neutral-800/90 border border-neutral-700 rounded-full p-0.5 ml-2"
                role="group"
                aria-label="Language"
              >
                <button
                  type="button"
                  onClick={() => setLang('da')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                    lang === 'da'
                      ? 'bg-teal-500 text-white'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  DA
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                    lang === 'en'
                      ? 'bg-teal-500 text-white'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-3 md:hidden">
              <div className="flex items-center bg-neutral-800/90 border border-neutral-700 rounded-full p-0.5">
                <button
                  type="button"
                  onClick={() => setLang('da')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                    lang === 'da' ? 'bg-teal-500 text-white' : 'text-neutral-300'
                  }`}
                >
                  DA
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                    lang === 'en' ? 'bg-teal-500 text-white' : 'text-neutral-300'
                  }`}
                >
                  EN
                </button>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Menu"
                className="text-white p-1"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            mobileMenuOpen ? 'max-h-96' : 'max-h-0'
          }`}
        >
          <div className="bg-neutral-900 px-4 py-4 space-y-2 border-t border-neutral-800">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-white hover:bg-neutral-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 pt-20"
      >
        {/* Ambient blurred blobs */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-teal-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-24">
          {/* Avatar + overlapping Globe badge */}
          <div className="relative inline-block mb-8">
            <ProfileAvatar
              sizeClass="w-32 h-32 md:w-40 md:h-40"
              textClass="text-4xl md:text-5xl"
            />
            <div className="absolute -bottom-3 -right-3 bg-neutral-900 p-3 rounded-full shadow-lg border border-neutral-700">
              <Globe className="w-7 h-7 text-teal-400" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 tracking-tight">
            {profile.name}
          </h1>

          <p className="text-lg md:text-2xl text-teal-400 font-semibold mb-6">
            {t.hero.role}
          </p>

          <p className="text-lg md:text-2xl text-neutral-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            {t.hero.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-500 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {t.hero.ctaProjects}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-neutral-900 transform hover:scale-105 transition-all duration-300"
            >
              {t.hero.ctaContact}
            </button>
          </div>
        </div>

        {/* Scroll down indicator */}
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/50 hover:text-white transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
              {t.about.title}
            </h2>
            <div className="w-24 h-1 bg-teal-500 mx-auto mb-12" />
          </Reveal>

          {/* 3 Highlight Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Reveal delayMs={0}>
              <div className="text-center p-6 bg-neutral-50 rounded-lg transform hover:scale-105 transition-all duration-300 h-full border border-neutral-100">
                <div className="inline-block p-4 bg-teal-100 rounded-full mb-4">
                  <GraduationCap className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {t.about.cards.education.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {t.about.cards.education.text}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="text-center p-6 bg-neutral-50 rounded-lg transform hover:scale-105 transition-all duration-300 h-full border border-neutral-100">
                <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {t.about.cards.focus.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {t.about.cards.focus.text}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <div className="text-center p-6 bg-neutral-50 rounded-lg transform hover:scale-105 transition-all duration-300 h-full border border-neutral-100">
                <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {t.about.cards.strengths.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {t.about.cards.strengths.text}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Dark Bio & Summary Card */}
          <Reveal>
            <div className="bg-gradient-to-r from-neutral-800 to-neutral-900 rounded-lg p-8 md:p-12 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-white">
                {t.about.bioHeading}
              </h3>
              <div className="space-y-4 text-lg leading-relaxed text-neutral-300">
                {t.about.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <h3 className="text-2xl font-bold mt-10 mb-4 text-white">
                {t.about.resumeHeading}
              </h3>
              <div className="space-y-4 text-lg leading-relaxed text-neutral-300">
                {t.about.resumeParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Volunteering & Interests Sub-grid */}
              <div className="mt-10 pt-8 border-t border-neutral-700 grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <HeartHandshake className="w-5 h-5 text-teal-400" />
                    <h4 className="text-lg font-bold text-white">
                      {t.about.volunteeringHeading}
                    </h4>
                  </div>
                  <div className="space-y-4">
                    {t.about.volunteeringItems.map((vol) => (
                      <div key={vol.org} className="bg-neutral-800/70 rounded-lg p-4 border border-neutral-700/60">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-white">
                            {vol.role} — {vol.org}
                          </span>
                          <span className="text-xs font-medium text-teal-400">
                            {vol.period}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-300">{vol.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-white mb-4">
                    {t.about.interestsHeading}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {t.about.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-neutral-800 text-teal-300 border border-teal-500/30"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. EXPERIENCE & EDUCATION TIMELINE (matches Semesters timeline structure) */}
      <section id="experience" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
              {t.timeline.title}
            </h2>
            <div className="w-24 h-1 bg-teal-500 mx-auto mb-12" />
          </Reveal>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-teal-500" />

            {t.timeline.items.map((item, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <div
                    className={`relative mb-12 md:flex ${
                      isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                    }`}
                  >
                    {/* Empty opposite column on desktop */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Center dot */}
                    <div className="absolute left-8 md:left-1/2 top-6 w-6 h-6 -ml-3 bg-teal-500 rounded-full border-4 border-white shadow-lg z-10" />

                    {/* Card Column */}
                    <div className="md:w-1/2 ml-16 md:ml-0 md:px-8">
                      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="flex flex-wrap items-start gap-3 mb-3">
                          <div className="flex items-center flex-1 min-w-[200px]">
                            <BookOpen className="w-6 h-6 text-teal-500 mr-3 flex-shrink-0" />
                            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 leading-snug">
                              {item.title}
                            </h3>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getBadgeStyle(
                              item.badgeType
                            )}`}
                          >
                            {item.badge}
                          </span>
                        </div>

                        <p className="text-sm text-teal-600 font-semibold mb-1">
                          {item.organization}
                        </p>
                        <p className="text-xs font-medium text-neutral-500 mb-4">
                          {item.period}
                        </p>

                        <p className="text-neutral-600 mb-4 leading-relaxed">
                          {item.summary}
                        </p>

                        <p className="text-sm font-semibold text-neutral-900 mb-2">
                          {t.timeline.keyTopicsLabel}
                        </p>
                        <ul className="space-y-2">
                          {item.highlights.map((hl) => (
                            <li key={hl} className="flex items-start text-neutral-700 text-sm">
                              <Check className="w-5 h-5 text-teal-500 mr-2 flex-shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROJECTS SECTION */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
              {t.projectsSection.title}
            </h2>
            <div className="w-24 h-1 bg-teal-500 mx-auto mb-12" />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => {
              const { gradient, Icon } = getProjectBannerStyle(project.theme);
              const coverImage = project.images[0];

              return (
                <Reveal key={project.id} delayMs={idx * 100} className="h-full">
                  <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 h-full flex flex-col border border-neutral-100">
                    {/* Top Cover */}
                    <div className="relative overflow-hidden h-56">
                      {coverImage ? (
                        <img
                          src={coverImage}
                          alt={project.title[lang]}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-6 text-center relative`}
                        >
                          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,#14b8a6,transparent_60%)]" />
                          <div className="relative z-10 p-4 rounded-2xl bg-white/10 border border-white/15 mb-3 group-hover:scale-110 transition-transform duration-500">
                            <Icon className="w-10 h-10 text-teal-400" />
                          </div>
                          {project.comingSoon && (
                            <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30">
                              <Clock className="w-3.5 h-3.5" />
                              {t.projectsSection.comingSoonBadge}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Body */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center text-teal-600 text-sm font-semibold mb-2">
                        <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>{project.period[lang]}</span>
                      </div>

                      <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-teal-600 transition-colors">
                        {project.title[lang]}
                      </h3>

                      <p className="text-neutral-600 mb-4 leading-relaxed text-sm">
                        {project.summary[lang]}
                      </p>

                      <ul className="space-y-2 mb-4">
                        {project.highlights[lang].map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start text-sm text-neutral-700"
                          >
                            <FileText className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex-grow" />

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-4 w-full px-4 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-500 transform hover:scale-105 transition-all duration-300"
                      >
                        {t.projectsSection.readMore}
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-neutral-600 text-lg">{t.projectsSection.moreComing}</p>
          </div>
        </div>
      </section>

      {/* 5. SKILLS SECTION */}
      <section id="skills" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
              {t.skills.title}
            </h2>
            <div className="w-24 h-1 bg-teal-500 mx-auto mb-12" />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.skills.categories.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 75} className="h-full">
                <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-500 h-full">
                  <div className="inline-block p-3 bg-teal-100 rounded-lg mb-4">
                    {renderSkillIcon(cat.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {cat.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {cat.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start text-neutral-700 text-sm md:text-base"
                      >
                        <span className="w-2 h-2 bg-teal-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Dark Continuous Development Banner */}
          <Reveal>
            <div className="mt-12 bg-gradient-to-r from-neutral-800 to-neutral-900 rounded-lg p-8 text-center shadow-lg">
              <h3 className="text-2xl font-bold text-white mb-4">
                {t.skills.bannerTitle}
              </h3>
              <p className="text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                {t.skills.bannerText}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. ROTATING QUOTE STRIP */}
      <div className="bg-neutral-50 py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="quotes shadow-sm">
            {t.quotes.map((quote, idx) => (
              <div
                key={quote.author}
                className={`q ${idx === activeQuote ? 'active' : ''}`}
              >
                <div>
                  <blockquote>{quote.text}</blockquote>
                  <cite>{quote.author}</cite>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. CONTACT SECTION & FOOTER */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
              {t.contact.title}
            </h2>
            <div className="w-24 h-1 bg-teal-500 mx-auto mb-12" />
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Column: Contact Info + CV PDF Button */}
            <Reveal>
              <div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  {t.contact.leftHeading}
                </h3>
                <p className="text-neutral-600 mb-8 leading-relaxed">
                  {t.contact.leftIntro}
                </p>

                <div className="space-y-4">
                  {/* Email */}
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center group"
                  >
                    <div className="p-3 bg-teal-100 rounded-lg mr-4 group-hover:bg-teal-600 transition-colors">
                      <Mail className="w-6 h-6 text-teal-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">
                        {t.contact.emailLabel}
                      </div>
                      <div className="text-neutral-600 group-hover:text-teal-600 transition-colors">
                        {profile.email}
                      </div>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="flex items-center group"
                  >
                    <div className="p-3 bg-teal-100 rounded-lg mr-4 group-hover:bg-teal-600 transition-colors">
                      <Phone className="w-6 h-6 text-teal-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">
                        {t.contact.phoneLabel}
                      </div>
                      <div className="text-neutral-600 group-hover:text-teal-600 transition-colors">
                        {profile.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center group">
                    <div className="p-3 bg-teal-600 rounded-lg mr-4 transition-colors">
                      <MapPin className="w-6 h-6 text-white transition-colors" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">
                        {t.contact.locationLabel}
                      </div>
                      <div className="text-neutral-600">
                        {profile.location[lang]}
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center group"
                  >
                    <div className="p-3 bg-teal-100 rounded-lg mr-4 group-hover:bg-teal-600 transition-colors">
                      <Linkedin className="w-6 h-6 text-teal-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900">
                        {t.contact.linkedinLabel}
                      </div>
                      <div className="text-neutral-600 group-hover:text-teal-600 transition-colors">
                        {profile.linkedinLabel}
                      </div>
                    </div>
                  </a>
                </div>

                <div className="mt-8">
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-500 transform hover:scale-105 transition-all duration-300 shadow-md"
                  >
                    {t.contact.cvButton}
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Dark Contact Form Card */}
            <Reveal delayMs={120}>
              <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-lg p-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <ProfileAvatar
                    sizeClass="w-14 h-14 mr-4"
                    textClass="text-lg"
                    borderClass="border-2 border-teal-500"
                  />
                  <h3 className="text-2xl font-bold text-white">
                    {t.contact.formHeading}
                  </h3>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-neutral-300 mb-1.5"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3 rounded-lg bg-neutral-700 text-white placeholder-neutral-400 border border-neutral-600 focus:border-teal-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-neutral-300 mb-1.5"
                    >
                      {t.contact.emailInputLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-lg bg-neutral-700 text-white placeholder-neutral-400 border border-neutral-600 focus:border-teal-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-neutral-300 mb-1.5"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-lg bg-neutral-700 text-white placeholder-neutral-400 border border-neutral-600 focus:border-teal-500 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-500 transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {t.contact.submitButton}
                  </button>

                  {formSent && (
                    <p className="text-sm text-teal-300 bg-teal-950/60 border border-teal-500/30 rounded-lg px-4 py-2.5">
                      {t.contact.sentNotice}
                    </p>
                  )}
                </form>
              </div>
            </Reveal>
          </div>

          {/* Footer */}
          <footer className="mt-20 pt-8 border-t border-neutral-200">
            <p className="text-center text-neutral-600 text-sm">{t.footer}</p>
          </footer>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        labels={t.projectsSection.modal}
        comingSoonBadge={t.projectsSection.comingSoonBadge}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
