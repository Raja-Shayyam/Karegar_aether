import { useEffect, useRef, useState } from "react";
import ConnectedNodes from "./ConnectedNodes";
import DocumentPreview, { resumeDocument } from "./DocumentPreview";
import RouteLink from "./RouteLink";
import { projectPath, projects } from "./projectCatalog";

type Navigate = (path: string) => void;

type ExperienceLevel = "Hands-on Experience" | "Working Knowledge" | "Currently Exploring";

const focusAreas = [
  {
    id: "01",
    title: "Full-Stack Development",
    text: "Building connected product experiences from responsive interfaces to APIs, application logic, and persistence.",
    technologies: ["JavaScript", "React", "Node.js", "MERN", "REST APIs"],
    project: "ProofWork",
    route: "/work/proofwork",
  },
  {
    id: "02",
    title: "Blockchain Engineering",
    text: "Developing smart-contract workflows and wallet-connected applications with attention to state and trust boundaries.",
    technologies: ["Solidity", "EVM", "Hardhat", "viem / wagmi"],
    project: "ProofWork",
    route: "/work/proofwork",
  },
  {
    id: "03",
    title: "Applied AI",
    text: "Integrating language models and AI-assisted workflows into practical product and verification experiences.",
    technologies: ["Generative AI", "LLM APIs", "AI workflows"],
    project: "SupplyFin",
    route: "/work/supplyfin",
  },
  {
    id: "04",
    title: "Security & System Architecture",
    text: "Thinking through permissions, access control, system boundaries, error handling, and secure application structure.",
    technologies: ["RBAC", "Access control", "HLD / LLD"],
    project: "ProofWork",
    route: "/work/proofwork",
  },
];

type JourneyStage = {
  id: string;
  title: string;
  marker: string;
  text: string;
  outcome: string;
  outcomeLabel?: string;
  technologies: string[];
  projects: string[];
  resume?: boolean;
  evidence?: { label: string; href: string };
};

const journeyStages: JourneyStage[] = [
  {
    id: "01",
    title: "Computer Science Foundations",
    marker: "2024—2028 · In progress",
    text: "Bachelor of Computer Science at Capital University of Science & Technology, with programming, algorithms, data structures, and problem-solving foundations.",
    outcome: "C++ programming exercises and practice programs.",
    resume: true,
    evidence: { label: "C++ practice repository", href: "https://github.com/Raja-Shayyam/Program-Files" },
    technologies: ["C++", "Data structures", "Algorithms", "Computer science"],
    projects: [],
  },
  {
    id: "02",
    title: "Full-Stack Development",
    marker: "Practice stage",
    text: "Developing responsive interfaces, backend services, authentication and CRUD workflows, REST APIs, and database-backed applications.",
    outcome: "Built web interfaces and backend workflows, including the Buyzaar backend.",
    evidence: { label: "Buyzaar backend source", href: "https://github.com/Raja-Shayyam/Buyzaar__Backend" },
    technologies: ["JavaScript", "React", "Node.js", "Express", "MongoDB"],
    projects: ["ProofWork", "SunuProof"],
  },
  {
    id: "03",
    title: "Blockchain & Web3",
    marker: "Specialization stage",
    text: "Working with Solidity, EVM contracts, wallet interaction, blockchain events, transaction lifecycles, and decentralized application workflows.",
    outcome: "Implemented contract workflows and wallet-connected interactions for ProofWork. The linked practice projects include NFT marketplace and voting workflows.",
    technologies: ["Solidity", "EVM", "Hardhat", "viem", "wagmi"],
    projects: ["ProofWork", "NFT Marketplace", "Voting DApp", "Minting DApp"],
  },
  {
    id: "04",
    title: "AI-Integrated Engineering",
    marker: "Applied exploration",
    text: "Exploring LLM integration, multi-source verification workflows, document intelligence, and AI-assisted product experiences.",
    outcome: "Explored how AI/OCR could support invoice processing in the SupplyFin prototype, alongside language-model verification workflows.",
    outcomeLabel: "What I explored",
    technologies: ["Generative AI", "LLM APIs", "AI workflows", "RAG concepts"],
    projects: ["SupplyFin", "TruthLens AI"],
  },
  {
    id: "05",
    title: "Projects & Recognition",
    marker: "Evidence-led growth",
    text: "Building practical engineering projects and presenting them through internships, rapid build events, and competitive evaluation.",
    outcome: "Built and presented the ProofWork prototype. It advanced to fourth place from the top seven.",
    technologies: ["Product engineering", "Technical communication", "Rapid prototyping"],
    projects: ["ProofWork", "SplitFlow", "SupplyFin", "SunuProof"],
  },
  {
    id: "06",
    title: "Current Engineering Direction",
    marker: "Current focus",
    text: "Deepening full-stack and blockchain engineering while researching applied AI, cybersecurity, system architecture, and future cryptography.",
    outcome: "The Aether Lab tracks document open questions across the current research portfolio.",
    outcomeLabel: "Current work",
    technologies: ["Blockchain + AI", "Cybersecurity", "System design", "Research"],
    projects: ["Aether Lab"],
  },
];

type Skill = {
  name: string;
  level: ExperienceLevel;
  description: string;
  tools: string[];
  projects: string[];
};

const skillCategories: { id: string; title: string; skills: Skill[] }[] = [
  {
    id: "01",
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", level: "Hands-on Experience", description: "Frontend, backend, API, and Web3 integration development.", tools: ["React", "Node.js", "Express"], projects: ["ProofWork", "SunuProof"] },
      { name: "Solidity", level: "Hands-on Experience", description: "Smart-contract workflows, state, permissions, and decentralized application logic.", tools: ["Hardhat", "EVM", "viem"], projects: ["ProofWork", "NFT Marketplace", "Voting DApp"] },
      { name: "C++", level: "Working Knowledge", description: "Programming foundations, data structures, algorithms, and problem solving.", tools: ["VS Code", "Git"], projects: ["Academic practice"] },
      { name: "SQL", level: "Working Knowledge", description: "Relational data fundamentals and application data queries.", tools: ["MySQL"], projects: ["Development practice"] },
      { name: "Rust", level: "Currently Exploring", description: "Exploration connected to Solana and systems-oriented programming.", tools: ["Solana ecosystem"], projects: ["SplitFlow exploration"] },
    ],
  },
  {
    id: "02",
    title: "Frontend Engineering",
    skills: [
      { name: "React", level: "Hands-on Experience", description: "Component-driven interfaces, state, responsive UI, and integration workflows.", tools: ["Vite", "HTML", "CSS"], projects: ["ProofWork", "TruthLens AI"] },
      { name: "Responsive UI", level: "Hands-on Experience", description: "Adaptive layouts, accessible interaction states, and mobile-first implementation.", tools: ["CSS", "Figma"], projects: ["Portfolio", "ProofWork"] },
      { name: "Next.js", level: "Currently Exploring", description: "Framework concepts for routed and server-enabled React applications.", tools: ["React"], projects: ["No confirmed implementation"] },
    ],
  },
  {
    id: "03",
    title: "Backend Engineering",
    skills: [
      { name: "Node.js", level: "Hands-on Experience", description: "Application services, backend workflows, integrations, and API development.", tools: ["Express", "REST APIs"], projects: ["ProofWork", "TruthLens AI"] },
      { name: "REST APIs", level: "Hands-on Experience", description: "Resource-oriented endpoints, application integration, authentication, and CRUD.", tools: ["Express", "Postman"], projects: ["ProofWork", "SunuProof"] },
      { name: "Authentication", level: "Working Knowledge", description: "Application authentication and access-aware feature development.", tools: ["Node.js", "MongoDB"], projects: ["Full-stack practice"] },
    ],
  },
  {
    id: "04",
    title: "Blockchain & Web3",
    skills: [
      { name: "Smart Contracts", level: "Hands-on Experience", description: "Contract interaction, escrow concepts, milestones, funding, payments, and events.", tools: ["Solidity", "Hardhat", "EVM"], projects: ["ProofWork", "NFT Marketplace"] },
      { name: "Wallet Integration", level: "Hands-on Experience", description: "Wallet-connected application flows and transaction lifecycle handling.", tools: ["viem", "wagmi"], projects: ["ProofWork", "SplitFlow"] },
      { name: "Solana", level: "Working Knowledge", description: "Devnet payment and settlement workflow exploration.", tools: ["Wallet integration"], projects: ["SplitFlow"] },
      { name: "Anchor", level: "Currently Exploring", description: "Framework concepts in the Solana development ecosystem.", tools: ["Rust", "Solana"], projects: ["No confirmed advanced implementation"] },
    ],
  },
  {
    id: "05",
    title: "AI & Intelligent Systems",
    skills: [
      { name: "LLM Integration", level: "Hands-on Experience", description: "Connecting language models and external information sources to application workflows.", tools: ["Gemini LLMs", "APIs"], projects: ["TruthLens AI"] },
      { name: "AI Workflows", level: "Working Knowledge", description: "AI-assisted verification and product workflow design.", tools: ["LLM APIs", "External data APIs"], projects: ["TruthLens AI", "SupplyFin"] },
      { name: "RAG & Agents", level: "Currently Exploring", description: "Retrieval and agentic patterns under active research rather than claimed production mastery.", tools: ["Aether Lab"], projects: ["Research track"] },
    ],
  },
  {
    id: "06",
    title: "Data, Security & Architecture",
    skills: [
      { name: "MongoDB", level: "Hands-on Experience", description: "Document persistence and full-stack application data workflows.", tools: ["Mongoose", "Node.js"], projects: ["ProofWork"] },
      { name: "MySQL", level: "Working Knowledge", description: "Relational database foundations and application data modeling.", tools: ["SQL"], projects: ["Development practice"] },
      { name: "Access Control", level: "Working Knowledge", description: "Role and permission concepts across applications and smart contracts.", tools: ["RBAC", "Solidity"], projects: ["ProofWork"] },
      { name: "System Design", level: "Currently Exploring", description: "High-level and low-level design, responsibility boundaries, and secure architecture.", tools: ["HLD", "LLD"], projects: ["Case-study documentation"] },
    ],
  },
];

const ecosystem = [
  { name: "Solidity", type: "Blockchain", role: "Smart contracts", description: "Defines smart-contract rules for access, milestones, escrow and payments.", tools: ["Hardhat", "EVM", "viem"], skills: ["Smart Contracts", "Access Control"] },
  { name: "React", type: "Frontend", role: "Frontend", description: "Builds component-based product interfaces, including wallet-connected workflows.", tools: ["Vite", "HTML / CSS", "wagmi"], skills: ["Interface Engineering", "Wallet UI"] },
  { name: "Node.js", type: "Backend", role: "Backend", description: "Runs the backend services that connect application logic, APIs and stored data.", tools: ["Express", "REST APIs"], skills: ["API Development", "Business Logic"] },
  { name: "Applied AI", type: "Intelligence", role: "AI workflows", description: "Connects language models and external data to workflows such as verification.", tools: ["LLM APIs", "External data APIs"], skills: ["AI Integration", "Verification Workflows"] },
  { name: "Solana", type: "Blockchain", role: "Devnet payments", description: "Provides a network and Devnet environment for exploring wallet-based payments and settlement.", tools: ["Devnet", "Wallet integration"], skills: ["Payment Workflows", "Settlement Exploration"] },
  { name: "MongoDB", type: "Data", role: "Database", description: "Stores application data as documents and connects to Node.js through tools such as Mongoose.", tools: ["Mongoose", "Node.js"], skills: ["Persistence", "Application Data"] },
  { name: "Bitcoin Lightning", type: "Payments", role: "Settlement exploration", description: "A payment network explored in SunuProof’s merchant settlement workflow.", tools: ["Lightning Network"], skills: ["Payment Workflows", "Settlement Exploration"] },
];

const disciplines = [
  { label: "Full-Stack", title: "Full-Stack Development", technologies: ["React", "Node.js", "MongoDB"] },
  { label: "Blockchain", title: "Blockchain & Web3", technologies: ["Solidity", "Solana", "Bitcoin Lightning"] },
  { label: "Applied AI", title: "Applied AI", technologies: ["Applied AI"] },
];

const toolGroups = [
  ["01", "Development Workflow", ["VS Code", "Git", "GitHub", "Postman", "Figma", "AI-assisted coding workflows"]],
  ["02", "Frontend & Backend", ["React", "Vite", "Node.js", "Express", "HTML / CSS", "REST APIs"]],
  ["03", "Blockchain Development", ["Hardhat", "Solidity", "EVM", "viem", "wagmi", "Solana"]],
  ["04", "Data & Storage", ["MongoDB", "Mongoose", "MySQL"]],
  ["05", "AI & Integration", ["Gemini LLMs", "Tavily", "GNews", "External APIs"]],
] as const;

const services = [
  { id: "01", title: "Full-Stack Web Development", build: "Responsive application interfaces connected to backend services and databases.", problem: "Turning a product workflow into a usable end-to-end application.", tech: ["React", "Node.js", "Express", "MongoDB"], project: "ProofWork", route: "/work/proofwork" },
  { id: "02", title: "Blockchain & Smart Contract Development", build: "Smart-contract workflows and wallet-connected decentralized application features.", problem: "Adding transparent programmable rules and on-chain interactions where appropriate.", tech: ["Solidity", "Hardhat", "EVM", "viem"], project: "ProofWork", route: "/work/proofwork" },
  { id: "03", title: "AI Chatbot & LLM Integration", build: "LLM-connected product workflows and application assistance features.", problem: "Adding useful language-model capabilities without presenting them as autonomous certainty.", tech: ["LLM APIs", "Node.js", "External APIs"], project: "TruthLens AI" },
  { id: "04", title: "Backend & API Development", build: "REST APIs, business logic, integration layers, and application services.", problem: "Connecting product interfaces to secure, maintainable application behavior.", tech: ["Node.js", "Express", "REST APIs"], project: "ProofWork", route: "/work/proofwork" },
  { id: "05", title: "Database Design & Integration", build: "Application data models and persistence workflows for product features.", problem: "Organizing application information for reliable access and change.", tech: ["MongoDB", "Mongoose", "MySQL"], project: "SunuProof", route: "/work/sunuproof" },
  { id: "06", title: "Reliability, Debugging & Maintenance", build: "Issue diagnosis, integration repair, responsive refinement, and technical improvement.", problem: "Improving an existing application without unnecessary rewrites.", tech: ["Git", "Postman", "Browser tools"], project: "Engineering practice" },
];

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`scroll-reveal ${className}`}>{children}</div>;
}

function V2Heading({ index, label, title, description }: { index: string; label: string; title: string; description: string }) {
  return (
    <header className="section-heading">
      <p className="eyebrow"><span>{index}</span> {label}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </header>
  );
}

function V2PageHero({ index, label, title, description }: { index: string; label: string; title: string; description: string }) {
  return (
    <header className="page-hero">
      <div>
        <p className="eyebrow"><span>{index}</span> {label}</p>
        <h1>{title}</h1>
        <p className="section-description">{description}</p>
      </div>
      <span className="page-hero-index" aria-hidden="true">{index.replace(/\D/g, "")}</span>
    </header>
  );
}

export function CoreFocusSection({ navigate }: { navigate: Navigate }) {
  return <section className="content-section v2-section core-focus">
    <V2Heading index="01 —" label="Core engineering focus" title="Building across the full technology stack." description="Explore the disciplines behind the portfolio and the projects they support." />
    <div className="focus-grid">{focusAreas.map((item, index) => <Reveal key={item.id} className={`stagger-${index + 1}`}><article className="focus-card">
      <div className="focus-symbol" aria-hidden="true"><span>{item.id}</span><i /></div>
      <small>{item.id} — Focus area</small><h3>{item.title}</h3><p>{item.text}</p>
      <div className="v2-chip-row">{item.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
      <div className="focus-links"><RouteLink to="/expertise" navigate={navigate}>Explore skills →</RouteLink><RouteLink to={item.route} navigate={navigate}>{item.project} ↗</RouteLink></div>
    </article></Reveal>)}</div>
  </section>;
}

function TechnologyProjects({ technology, navigate }: { technology: string; navigate: Navigate }) {
  const links = projects.flatMap((project) => {
    const component = project.architecture.find((item) => item.technology === technology);
    return component ? [{ project, component }] : [];
  });
  const buyzaar = technology === "MongoDB" || technology === "Node.js";

  return (
    <ul className="technology-projects">
      {links.map(({ project, component }) => (
        <li key={project.slug}>
          <RouteLink to={projectPath(project, component)} navigate={navigate}>{project.title} →</RouteLink>
          <span>{component.title} · {component.scope ?? project.status}</span>
        </li>
      ))}
      {buyzaar && (
        <li>
          <a href="https://github.com/Raja-Shayyam/Buyzaar__Backend/blob/main/newItems/package.json" target="_blank" rel="noreferrer">Buyzaar backend ↗</a>
          <span>Express and Mongoose dependencies · Public source</span>
        </li>
      )}
    </ul>
  );
}

function EcosystemExplorer({ navigate, compact = false, graph = false, initialTechnology }: {
  navigate: Navigate;
  compact?: boolean;
  graph?: boolean;
  initialTechnology?: string;
}) {
  const available = compact ? ecosystem.slice(0, 4) : ecosystem;
  const [active, setActive] = useState(() =>
    available.find((item) => item.name.toLowerCase() === initialTechnology?.toLowerCase())?.name
    ?? (graph ? "React" : available[0].name),
  );
  const [preview, setPreview] = useState<string | null>(null);
  const selected = available.find(({ name }) => name === (preview ?? active)) ?? available[0];
  const discipline = disciplines.find((item) => item.technologies.includes(active)) ?? disciplines[0];

  return (
    <div className={graph ? "ecosystem technology-graph" : "ecosystem"}>
      {graph ? (
        <>
          <div className="graph-disciplines" role="group" aria-label="Engineering disciplines">
            {disciplines.map((item) => (
              <button key={item.label} type="button" aria-pressed={item === discipline} onClick={() => {
                setPreview(null);
                setActive(item.technologies[0]);
              }}>{item.label}</button>
            ))}
          </div>
          <ConnectedNodes title={discipline.title} label="Core discipline" value={active} preview={preview}
            nodes={discipline.technologies.map((name) => ({
              id: name,
              title: name,
              detail: ecosystem.find((item) => item.name === name)?.role ?? "",
            }))}
            onSelect={setActive} onPreview={setPreview} />
        </>
      ) : (
        <div className="ecosystem-selector" role="group" aria-label="Technology ecosystem">
          {available.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={active === item.name} onClick={() => setActive(item.name)}>
              <span>0{index + 1}</span>{item.name}
            </button>
          ))}
        </div>
      )}
      <div className="ecosystem-map">
        <div className="ecosystem-core" aria-live="polite">
          <small>{selected.type}</small>
          <strong>{selected.name}</strong>
          <p>{selected.description}</p>
        </div>
        <div className="ecosystem-relationships">
          <div className="relationship-column"><small>Related tools</small>{selected.tools.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="relationship-column"><small>Related skills</small>{selected.skills.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="relationship-column"><small>Related projects</small><TechnologyProjects technology={selected.name} navigate={navigate} /></div>
        </div>
        <svg className="ecosystem-lines" key={selected.name} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M46 50 C49 50 51 24 54 24 M46 50 H54 M46 50 C49 50 51 76 54 76" /></svg>
      </div>
    </div>
  );
}

export function ToolsPreview({ navigate }: { navigate: Navigate }) {
  return <section className="content-section v2-section tools-preview"><V2Heading index="02 —" label="Technology ecosystem" title="Tools connected to skills and real work." description="Select a technology to see how it relates to development tools, engineering capabilities, and supported projects." /><Reveal><EcosystemExplorer navigate={navigate} compact /><RouteLink className="v2-section-link" to="/tools" navigate={navigate}>Explore the complete tools ecosystem →</RouteLink></Reveal></section>;
}

const projectRoutes: Record<string, string> = {
  ...Object.fromEntries(projects.map((project) => [project.title, projectPath(project)])),
  "Minting DApp": "/work/minting-dapp",
  "Aether Lab": "/aether-lab",
};

function JourneyTimeline({ navigate, preview = false }: { navigate: Navigate; preview?: boolean }) {
  const [active, setActive] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const items = preview ? journeyStages.slice(0, 4) : journeyStages;

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const milestones = Array.from(timeline.querySelectorAll<HTMLElement>(".journey-reveal"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = parseFloat(getComputedStyle(timeline).getPropertyValue("--timeline-offset")) || 32;
      const reached = window.innerHeight * .55 - timeline.getBoundingClientRect().top - offset;
      timeline.style.setProperty("--timeline-progress", motion.matches ? "100%" : Math.max(0, reached) + "px");
      for (const milestone of milestones) milestone.toggleAttribute("data-reached", motion.matches || milestone.offsetTop <= reached);
    };
    const schedule = () => {
      if (!motion.matches && !frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(timeline);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={timelineRef} className="journey-timeline">
      {items.map((stage, index) => {
        const expanded = active === index;
        const panelId = "journey-" + stage.id;
        const evidenceProjects = projects.filter((project) => project.source && stage.projects.includes(project.title));
        return (
          <Reveal className={`journey-reveal stagger-${(index % 3) + 1}`} key={stage.id}>
            <article className={expanded ? "journey-stage active" : "journey-stage"}>
              <span className="journey-node" aria-hidden="true" />
              <button type="button" onClick={() => setActive(expanded ? -1 : index)} aria-expanded={expanded} aria-controls={panelId}>
                <small><span>{stage.id}</span> {stage.marker}</small>
                <h3>{stage.title}</h3>
                <i aria-hidden="true">{expanded ? "−" : "+"}</i>
              </button>
              <div className="journey-detail" id={panelId} inert={!expanded}>
                <div className="journey-detail-clip">
                  <div className="journey-detail-content">
                    <div className="journey-outcomes">
                      <div><small>What I learned</small><p>{stage.text}</p></div>
                      <div><small>{stage.outcomeLabel ?? "What I built"}</small><p>{stage.outcome}</p></div>
                    </div>
                    <div>
                      <small>Technologies</small>
                      <div className="v2-chip-row">{stage.technologies.map((item) => <span key={item}>{item}</span>)}</div>
                    </div>
                    {stage.projects.length > 0 && (
                      <div>
                        <small>Related work</small>
                        <div className="related-project-links">
                          {stage.projects.map((project) => projectRoutes[project]
                            ? <RouteLink key={project} to={projectRoutes[project]} navigate={navigate}>{project} ↗</RouteLink>
                            : <span key={project}>{project}</span>
                          )}
                        </div>
                      </div>
                    )}
                    {(stage.resume || stage.evidence || evidenceProjects.length > 0) && (
                      <div className="journey-evidence">
                        <small>Supporting evidence</small>
                        <div>
                          {stage.resume && <DocumentPreview document={resumeDocument} label="Preview résumé" />}
                          {stage.evidence && <a className="evidence-button" href={stage.evidence.href} target="_blank" rel="noreferrer">{stage.evidence.label} ↗</a>}
                          {evidenceProjects.map((project) => <a className="evidence-button" key={project.slug} href={project.source?.href} target="_blank" rel="noreferrer">{project.title} source ↗</a>)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

export function JourneyPreview({ navigate }: { navigate: Navigate }) {
  return <section className="content-section v2-section journey-preview"><V2Heading index="03 —" label="Engineering journey" title="From foundations to connected systems." description="A professional record of academic development, full-stack practice, blockchain specialization, and intelligent-system exploration." /><JourneyTimeline navigate={navigate} preview /><RouteLink className="v2-section-link" to="/journey" navigate={navigate}>Explore the complete journey →</RouteLink></section>;
}

export function ServicesPreview({ navigate }: { navigate: Navigate }) {
  return <section className="content-section v2-section services-preview"><V2Heading index="07 —" label="Services I can help with" title="What I can help build." description="Potential services I can personally undertake, presented without unsupported claims of agency scale, audits, or production delivery." /><div className="services-grid">{services.map((service, index) => <Reveal key={service.id} className={`stagger-${(index % 3) + 1}`}><article className="service-card"><span>{service.id}</span><h3>{service.title}</h3><p>{service.build}</p><small>Typical problem</small><p>{service.problem}</p><div className="v2-chip-row">{service.tech.map((item) => <span key={item}>{item}</span>)}</div><div className="service-footer"><span>Related: {service.project}</span><RouteLink to="/contact" navigate={navigate}>Discuss a project →</RouteLink></div></article></Reveal>)}</div><RouteLink className="v2-section-link" to="/services" navigate={navigate}>View service details →</RouteLink></section>;
}

export function LabPreview({ navigate }: { navigate: Navigate }) {
  return <section className="content-section v2-section lab-preview-v2"><V2Heading index="09 —" label="Aether Lab" title="Research beyond the current build." description="Exploring blockchain systems, applied AI, cybersecurity, and future cryptography with clear research-status labels." /><div className="lab-preview-grid">{["Blockchain Systems", "Applied AI", "Cybersecurity", "Future Cryptography"].map((item, index) => <Reveal key={item} className={`stagger-${index + 1}`}><div><span>0{index + 1}</span><h3>{item}</h3><small>{index < 2 ? "Experimenting" : "Researching"}</small></div></Reveal>)}</div><RouteLink className="v2-section-link" to="/aether-lab" navigate={navigate}>Enter Aether Lab →</RouteLink></section>;
}

export function JourneyPage({ navigate }: { navigate: Navigate }) {
  return <div className="inner-page"><V2PageHero index="02 / Journey" label="Professional development" title="The engineering journey" description="From computer science foundations to full-stack engineering, blockchain development, and intelligent systems." /><section className="inner-section journey-page"><JourneyTimeline navigate={navigate} /><div className="journey-note"><span>Editable experience record</span><h3>DeFi Labs / defiLabs</h3><p>The supplied résumé lists a Blockchain / Web3 Developer internship with the year 2026. Completion status and precise dates remain to be confirmed.</p><DocumentPreview document={resumeDocument} label="Preview résumé" /></div></section><section className="cross-link"><span>Next system</span><RouteLink to="/expertise" navigate={navigate}>Explore skills & expertise <i>→</i></RouteLink></section></div>;
}

function SkillExplorer({ navigate }: { navigate: Navigate }) {
  const allSkills = skillCategories.flatMap((category) => category.skills);
  const [selectedName, setSelectedName] = useState(allSkills[0].name);
  const selected = allSkills.find((skill) => skill.name === selectedName) ?? allSkills[0];
  return <div className="skill-explorer">
    <div className="skill-category-list">{skillCategories.map((category) => <article key={category.id}><div><span>{category.id}</span><h2>{category.title}</h2></div><div className="skill-buttons">{category.skills.map((skill) => <button key={skill.name} type="button" aria-pressed={selected.name === skill.name} className={selected.name === skill.name ? "active" : ""} onClick={() => setSelectedName(skill.name)}><span>{skill.name}</span><small>{skill.level}</small></button>)}</div></article>)}</div>
    <aside className="skill-detail"><small>Selected capability</small><h2>{selected.name}</h2><span className={`experience-label level-${selected.level.toLowerCase().replace(/ /g, "-")}`}>{selected.level}</span><p>{selected.description}</p><div><small>Related tools</small><div className="v2-chip-row">{selected.tools.map((item) => <span key={item}>{item}</span>)}</div></div><div><small>Related projects</small>{ecosystem.some((item) => item.name === selected.name)
      ? <TechnologyProjects technology={selected.name} navigate={navigate} />
      : <div className="related-project-links">{selected.projects.map((project) => projectRoutes[project] ? <RouteLink key={project} to={projectRoutes[project]} navigate={navigate}>{project} ↗</RouteLink> : <span key={project}>{project}</span>)}</div>}</div></aside>
  </div>;
}

export function SkillsPage({ navigate }: { navigate: Navigate }) {
  return (
    <div className="inner-page">
      <V2PageHero index="03 / Skills" label="Capabilities and experience" title="Skills & expertise" description="Trace technologies to the engineering work they support, then explore the full skills directory." />
      <section className="inner-section">
        <div className="inner-section-title">
          <h2>Technology relationships</h2>
          <p className="section-description">The graph illustrates how skills fit together. Each linked case study identifies the technologies used or explored in that project.</p>
        </div>
        <EcosystemExplorer navigate={navigate} graph />
        <div className="skills-directory">
          <div className="inner-section-title"><h2>Skills directory</h2></div>
          <SkillExplorer navigate={navigate} />
        </div>
      </section>
      <section className="cross-link"><span>Build environment</span><RouteLink to="/tools" navigate={navigate}>Explore tools & technologies <i>→</i></RouteLink></section>
    </div>
  );
}

export function ToolsPage({ navigate }: { navigate: Navigate }) {
  const initialTechnology = new URLSearchParams(window.location.search).get("tech") ?? undefined;
  return (
    <div className="inner-page">
      <V2PageHero index="04 / Tools" label="Development ecosystem" title="Tools & technologies" description="A distinct view of the development environment, connected to the skills and projects it supports." />
      <section className="inner-section">
        <EcosystemExplorer navigate={navigate} initialTechnology={initialTechnology} />
        <div className="tool-groups">
          {toolGroups.map(([id, title, tools]) => (
            <Reveal key={title}>
              <article>
                <div><span>{id}</span><h2>{title}</h2></div>
                <div className="tool-list">{tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="cross-link">
        <span>Applied systems</span>
        <RouteLink to="/work" navigate={navigate}>Explore engineering work <i>→</i></RouteLink>
      </section>
    </div>
  );
}

export function ServicesPage({ navigate }: { navigate: Navigate }) {
  const [active, setActive] = useState(0);
  return <div className="inner-page services-page"><V2PageHero index="06 / Services" label="Personal engineering services" title="What I can help build" description="Focused development support grounded in demonstrated technologies and project practice—not claims of agency scale or unsupported commercial delivery." /><section className="inner-section services-page-grid"><div className="service-tabs" role="tablist">{services.map((service, index) => <button role="tab" aria-selected={active === index} className={active === index ? "active" : ""} key={service.id} onClick={() => setActive(index)}><span>{service.id}</span>{service.title}</button>)}</div><article className="service-detail-panel"><small>Selected service / {services[active].id}</small><h2>{services[active].title}</h2><div><span>What I can build</span><p>{services[active].build}</p></div><div><span>Problem addressed</span><p>{services[active].problem}</p></div><div><span>Relevant technologies</span><div className="v2-chip-row">{services[active].tech.map((item) => <span key={item}>{item}</span>)}</div></div><div><span>Relevant example</span><p>{services[active].project}</p></div><RouteLink className="button button-primary" to="/contact" navigate={navigate}>Discuss a project →</RouteLink></article></section></div>;
}
