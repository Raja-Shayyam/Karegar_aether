import { useEffect, useLayoutEffect, useRef, useState } from "react";
import AetherPointer from "./AetherPointer";
import ContactForm from "./ContactForm";
import HeroNetwork from "./HeroNetwork";
import PrimaryNavigation from "./PrimaryNavigation";
import { keepMenuFocus, mobileNavigation, navigationKey } from "./navigation";
import ProjectConnections from "./ProjectConnections";
import RouteLink from "./RouteLink";
import { primaryProjects, projectPath, projects } from "./projectCatalog";
import InnerPage from "./InnerPages";
import WorkIntro, { matchesProjectFilter, type ProjectFilter } from "./WorkIntro";
import {
  CoreFocusSection,
  JourneyPreview,
  LabPreview,
  ServicesPreview,
  ToolsPreview,
} from "./ProfessionalSystems";

type IconName =
  | "arrow"
  | "close"
  | "code"
  | "cube"
  | "github"
  | "linkedin"
  | "mail"
  | "menu"
  | "moon"
  | "sun";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14M14 6l6 6-6 6" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    code: <><path d="m9 18-6-6 6-6M15 6l6 6-6 6" /></>,
    cube: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9" /></>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7.4A5.8 5.8 0 0 0 19.2 3 5.4 5.4 0 0 0 19 0s-1.2-.4-4 1.5a13.4 13.4 0 0 0-7 0C5.2-.4 4 0 4 0a5.4 5.4 0 0 0-.2 3A5.8 5.8 0 0 0 2.2 7c0 5.8 3.5 7 6.8 7.4A4.8 4.8 0 0 0 8 18v4" /><path d="M8 19c-3 .9-3-1.5-4-2" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    moon: <><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <a className="brand-lockup" href="/" aria-label="Karegar Aether, home">
      <span className="brand-mark">
        <img src="/brand/karegar-aether-primary.webp" alt="" />
      </span>
      {!compact && (
        <span className="brand-wordmark">
          <strong>KAREGAR AETHER</strong>
          <small>Technology &amp; Innovation</small>
        </span>
      )}
    </a>
  );
}

const expertise = [
  { id: "01", title: "Full-Stack Engineering", text: "React, Node.js, REST APIs, MongoDB, and thoughtful product architecture." },
  { id: "02", title: "Blockchain Engineering", text: "Solidity, EVM, OpenZeppelin, Solana, Rust / Anchor, and smart contracts." },
  { id: "03", title: "Applied AI", text: "LLM integrations, agents, RAG, and AI-assisted engineering workflows." },
  { id: "04", title: "Security & Architecture", text: "Access control, contract security, threat-aware design, HLD, and LLD." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const stored = window.localStorage.getItem("karegar-theme");
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [scrolled, setScrolled] = useState(false);
  const [location, setLocation] = useState(window.location.href);
  const route = new URL(location);
  const path = route.pathname;
  const activeMobileLink = navigationKey(path, route.hash);
  const visibleProjects = primaryProjects.filter((project) =>
    matchesProjectFilter(filter, project.category, project.stack),
  );

  const navigate = (nextPath: string) => {
    const url = new URL(nextPath, window.location.href);
    if (url.href !== window.location.href) {
      window.history.pushState({}, "", url);
      setLocation(url.href);
    } else if (!url.hash) {
      window.scrollTo({ top: 0 });
    } else {
      document.getElementById(url.hash.slice(1))?.scrollIntoView();
    }
    setMenuOpen(false);
  };

  useLayoutEffect(() => {
    const hash = new URL(location).hash;
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("karegar-theme", theme);
  }, [theme]);

  useEffect(() => {
    const routeMetadata: Record<string, [string, string]> = {
      "/": [
        "Karegar Aether — Abdul Muqeet Rehan",
        "Engineering portfolio of Abdul Muqeet Rehan, focused on full-stack development, blockchain, Web3, and applied AI.",
      ],
      "/work": ["Engineering Work — Karegar Aether", "Selected full-stack, blockchain, Web3, fintech, and applied AI engineering projects."],
      "/journey": ["Engineering Journey — Karegar Aether", "Academic, full-stack, blockchain, applied AI, project, and research development milestones."],
      "/expertise": ["Technical Expertise — Karegar Aether", "Technologies and engineering disciplines used by Abdul Muqeet Rehan."],
      "/tools": ["Tools & Technologies — Karegar Aether", "The development ecosystem connecting tools, engineering skills, and supported projects."],
      "/services": ["Engineering Services — Karegar Aether", "Full-stack, blockchain, AI integration, backend, data, and technical improvement services."],
      "/achievements": ["Recognition & Milestones — Karegar Aether", "Confirmed competition recognition, selections, experience, and credentials."],
      "/aether-lab": ["Aether Lab — Karegar Aether", "Research and experimentation across blockchain systems, applied AI, cybersecurity, and future cryptography."],
      "/about": ["About Abdul Muqeet Rehan — Karegar Aether", "Background, engineering philosophy, and professional direction of Abdul Muqeet Rehan."],
      "/insights": ["Engineering Insights — Karegar Aether", "Technical writing and future notes on architecture, security, AI, Solana, and system design."],
      "/contact": ["Contact Abdul Muqeet Rehan — Karegar Aether", "Contact Abdul Muqeet Rehan about engineering opportunities and technical collaboration."],
    };
    const project = projects.find((item) => projectPath(item) === path);
    const [title, description] = project
      ? [project.title + " Case Study — Karegar Aether", project.description]
      : (routeMetadata[path] ?? ["Karegar Aether", "Technology and innovation portfolio of Abdul Muqeet Rehan."]);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [path]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    const overflow = document.body.style.overflow;
    desktop.addEventListener("change", closeOnDesktop);
    document.body.style.overflow = "hidden";
    mobilePanelRef.current?.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = overflow;
      menuButtonRef.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  useEffect(() => {
    const handlePopState = () => setLocation(window.location.href);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <div className="site-shell">
      <AetherPointer />
      <header className={`navbar ${scrolled ? "is-scrolled" : ""}`} inert={menuOpen}>
        <div className="nav-inner">
          <BrandLockup />
          <PrimaryNavigation path={path} hash={route.hash} navigate={navigate} />
          <div className="nav-actions">
            <button
              className="icon-button theme-toggle"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            <button
              ref={menuButtonRef}
              className="icon-button menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <div ref={mobilePanelRef} id="mobile-navigation" className={`mobile-panel ${menuOpen ? "is-open" : ""}`}
        role="dialog" aria-label="Mobile menu" aria-modal={menuOpen || undefined} inert={!menuOpen} onKeyDown={keepMenuFocus}>
        <div className="mobile-panel-top">
          <BrandLockup compact />
          <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {mobileNavigation.map(({ label, href, newTab }, index) => {
            const content = <><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}</>;
            return newTab ? (
              <a key={href} href={href} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>{content}</a>
            ) : (
              <RouteLink key={href} to={href} navigate={navigate} aria-current={activeMobileLink === href ? "page" : undefined}>{content}</RouteLink>
            );
          })}
        </nav>
        <p>Engineering intelligent systems through software, blockchain, and applied AI.</p>
      </div>

      <main key={path + route.search} className={path === "/" ? undefined : "route-enter"} inert={menuOpen}>
        {path === "/" ? (
          <>
        <section className="hero section-grid" id="home">
          <HeroNetwork />
          <div className="hero-copy reveal">
            <p className="eyebrow"><span>KA / 001</span> Technology &amp; Innovation</p>
            <p className="hero-name">Abdul Muqeet Rehan</p>
            <h1>Building intelligent <em>digital products.</em></h1>
            <p className="hero-description">
              I develop full-stack applications, explore blockchain technologies, and integrate AI into practical
              digital solutions with a focus on thoughtful architecture, functionality and security.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" data-aether-ripple href="/work" onClick={(event) => { event.preventDefault(); navigate("/work"); }}>Explore my work <Icon name="arrow" /></a>
              <a className="button button-secondary" href="/resume/abdul-muqeet-rehan-resume.pdf" target="_blank" rel="noreferrer">Download résumé</a>
            </div>
            <div className="hero-profile">
              <nav className="hero-socials" aria-label="Professional links">
                <a href="https://github.com/Raja-Shayyam" target="_blank" rel="noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a href="https://www.linkedin.com/in/abdul-muqeet-rehan-23bb44375" target="_blank" rel="noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <RouteLink to="/contact" navigate={navigate}>
                  Contact me <span aria-hidden="true">→</span>
                </RouteLink>
              </nav>
              <p className="availability">
                <span aria-hidden="true" />
                Open to meaningful engineering opportunities
              </p>
            </div>
          </div>

          <div className="hero-art reveal reveal-delay">
            <div className="art-coordinates top">System connections</div>
            <div className="orbital-ring ring-one" />
            <div className="orbital-ring ring-two" />
            <div className="logo-stage">
              <div className="primary-logo-frame">
                <img
                  src="/brand/karegar-aether-primary.webp"
                  alt="Karegar Aether calligraphic logo, Technology and Innovation"
                />
              </div>
            </div>
            <div className="art-caption">
              <span>Invisible connections.</span>
              <strong>Tangible engineering.</strong>
            </div>
          </div>
        </section>

        <section className="credibility" aria-label="Professional focus">
          <div className="credibility-inner section-grid">
            <div><span>01 / Practice</span><strong>Product-minded engineering</strong></div>
            <div><span>02 / Recognition</span><strong>ProofWork top-four finalist</strong></div>
            <div><span>03 / Focus</span><strong>Full-stack developer · Blockchain &amp; applied AI</strong></div>
            <p>SELECTED RECORD<br />2024—PRESENT</p>
          </div>
        </section>

        <CoreFocusSection navigate={navigate} />
        <ToolsPreview navigate={navigate} />
        <JourneyPreview navigate={navigate} />

        <section className="content-section work-section" id="work">
          <WorkIntro heading="h2" filter={filter} onFilterChange={setFilter} />

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.slug} data-aether-target>
                <div className="project-visual">
                  <div className="project-number">{String(primaryProjects.indexOf(project) + 1).padStart(2, "0")}</div>
                  <div className="project-diagram" aria-hidden="true">
                    <span /><span /><span /><i /><b />
                  </div>
                  {project.featured && <div className="ranking">Recognition<br /><strong>4th / top seven</strong></div>}
                </div>
                <div className="project-content">
                  <div className="card-topline">
                    <span>{project.featured ? "Flagship project" : project.category}</span>
                    <span className="status-badge">{project.status}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ProjectConnections project={project} navigate={navigate} />
                  <RouteLink className="card-link" to={projectPath(project)} navigate={navigate} aria-label={"View case study for " + project.title}>
                    View case study <span aria-hidden="true">→</span>
                  </RouteLink>
                </div>
              </article>
            ))}
          </div>
          {visibleProjects.length === 0 && (
            <p className="empty-filter">No project in this preview is tagged {filter} yet.</p>
          )}
        </section>

        <section className="content-section expertise-section" id="expertise">
          <header className="section-heading">
            <p className="eyebrow"><span>05 —</span> Technical expertise</p>
            <h2>Engineering across <em>the stack</em></h2>
            <p className="section-description">Building connected systems from interface and business logic to decentralized infrastructure.</p>
          </header>
          <div className="expertise-list">
            {expertise.map((item) => (
              <article key={item.id}>
                <span>{item.id}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Icon name="arrow" />
              </article>
            ))}
          </div>
        </section>

        <ServicesPreview navigate={navigate} />

        <section className="content-section recognition-section" id="achievements">
          <div className="recognition-feature">
            <p className="eyebrow"><span>08 —</span> Achievements &amp; recognition</p>
            <blockquote>“A credible engineering record is built through the problems solved, the decisions explained, and the work made real.”</blockquote>
          </div>
          <div className="recognition-details">
            <span className="achievement-result" aria-hidden="true">4th</span>
            <div>
              <small>Competition recognition / ProofWork</small>
              <h3>Advanced from an initial 7th place among 100+ projects to 4th position in the top seven.</h3>
              <p>Presented as documented project recognition—not a fabricated win or unsupported metric.</p>
            </div>
          </div>
        </section>

        <LabPreview navigate={navigate} />

        <section className="content-section about-section" id="about">
          <div className="about-monogram" aria-hidden="true"><span>AMR</span></div>
          <div className="about-copy">
            <p className="eyebrow"><span>10 —</span> About</p>
            <h2>Curious by nature. <em>Rigorous by practice.</em></h2>
            <p className="lead">I’m Abdul Muqeet Rehan, a BCS student and engineer focused on building practical, responsible digital systems.</p>
            <p>My work sits at the intersection of full-stack product development, blockchain infrastructure, and applied artificial intelligence. I approach each as an engineering tool—not a trend—and care about security, clarity, and durable system design.</p>
            <a className="text-link" href="/contact" onClick={(event) => { event.preventDefault(); navigate("/contact"); }}>Start a conversation <Icon name="arrow" /></a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro">
            <p className="eyebrow"><span>11 —</span> Contact</p>
            <h2>Have an idea <em>worth building?</em></h2>
            <p>Let’s connect and explore meaningful engineering opportunities.</p>
            <div className="social-row" aria-label="Professional profiles">
              <a href="https://github.com/Raja-Shayyam" target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a>
              <a href="https://www.linkedin.com/in/abdul-muqeet-rehan-23bb44375" target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
              <a href="mailto:shayanmuqeet@gmail.com"><Icon name="mail" /> Email</a>
            </div>
          </div>
          <ContactForm />
        </section>
          </>
        ) : (
          <InnerPage path={path} navigate={navigate} />
        )}
      </main>

      <footer className="site-footer" inert={menuOpen}>
        <div className="footer-inner section-grid">
          <BrandLockup />
          <p>Designed and engineered by Abdul Muqeet Rehan.</p>
          <a className="footer-link" href="/" onClick={(event) => { event.preventDefault(); path === "/" ? window.scrollTo({ top: 0 }) : navigate("/"); }}>Back to home <span>↑</span></a>
        </div>
      </footer>
    </div>
  );
}
