import { useState } from "react";
import ConnectedNodes from "./ConnectedNodes";
import ContactForm from "./ContactForm";
import DocumentPreview, { resumeDocument, type EvidenceDocument } from "./DocumentPreview";
import { JourneyPage, Reveal, ServicesPage, SkillsPage, ToolsPage } from "./ProfessionalSystems";
import ProjectConnections, { ProjectSources } from "./ProjectConnections";
import RouteLink from "./RouteLink";
import WorkIntro, { matchesProjectFilter, type ProjectFilter } from "./WorkIntro";
import { primaryProjects, projectPath, projects, type Project } from "./projectCatalog";

type Navigate = (path: string) => void;

function PageHero({
  index,
  label,
  title,
  accent,
  description,
}: {
  index: string;
  label: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <header className="page-hero">
      <div>
        <p className="eyebrow">
          <span>{index}</span>
          {label}
        </p>
        <h1>
          {title}
          {accent && (
            <>
              {" "}
              <em>{accent}</em>
            </>
          )}
        </h1>
        <p className="section-description">{description}</p>
      </div>
      <span className="page-hero-index" aria-hidden="true">
        {index.replace(/\D/g, "")}
      </span>
    </header>
  );
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`status-badge status-${status.toLowerCase().replace(/ /g, "-")}`}>{status}</span>;
}

function ProjectTile({ project, navigate, index }: { project: Project; navigate: Navigate; index: number }) {
  return (
    <article className={project.featured ? "inner-project-card featured" : "inner-project-card"} data-aether-target>
      <div className="inner-project-art" aria-hidden="true">
        <span>0{index + 1}</span>
        <div><i /><i /><i /></div>
      </div>
      <div className="inner-project-copy">
        <div className="card-topline">
          <span>{project.category}</span>
          <StatusBadge status={project.status} />
        </div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <ProjectConnections project={project} navigate={navigate} />
        <div className="project-contribution"><small>Contribution</small><p>{project.contribution}</p></div>
        <RouteLink className="card-link" to={projectPath(project)} navigate={navigate} aria-label={"View case study for " + project.title}>
          View case study <span aria-hidden="true">→</span>
        </RouteLink>
      </div>
    </article>
  );
}

function WorkPage({ navigate }: { navigate: Navigate }) {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const shown = primaryProjects.filter((project) => matchesProjectFilter(filter, project.category, project.stack));
  const additionalProjects = projects.filter((project) => project.additional);

  return (
    <div className="inner-page">
      <section className="inner-section work-section">
        <WorkIntro heading="h1" filter={filter} onFilterChange={setFilter} />
        <div className="inner-project-grid">
          {shown.map((project) => <ProjectTile project={project} navigate={navigate} index={primaryProjects.indexOf(project)} key={project.slug} />)}
        </div>
        {shown.length === 0 && <EmptyState title="No matching documented work" text="This category will appear when a supported project is added." />}
        <div className="additional-work">
          <div className="inner-section-title"><span>Additional work</span><h2>Web3 application practice</h2></div>
          <div>
            {additionalProjects.map((project, index) => (
              <article key={project.slug} data-aether-target>
                <span>0{index + 1}</span>
                <small>{project.category}</small>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <StatusBadge status={project.status} />
                <ProjectSources project={project} />
                <RouteLink className="additional-work-link" to={projectPath(project)} navigate={navigate}>Open case study →</RouteLink>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CrossLink navigate={navigate} to="/expertise" label="Next discipline" title="Explore technical expertise" />
    </div>
  );
}

function ArchitectureExplorer({ project }: { project: Project }) {
  const [selected, setSelected] = useState(() => {
    const request = new URLSearchParams(window.location.search).get("component");
    return Math.max(0, project.architecture.findIndex((component) => component.id === request));
  });
  const item = project.architecture[selected];

  return (
    <div className="architecture-explorer">
      <div className="architecture-flow" role="group" aria-label="Project architecture components">
        {project.architecture.map((node, index) => (
          <button
            key={node.id}
            type="button"
            className={selected === index ? "selected" : undefined}
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
            aria-controls="architecture-detail"
          >
            <span>0{index + 1}</span>
            <strong>{node.title}</strong>
            <small>{node.technology}</small>
          </button>
        ))}
      </div>
      <div className="architecture-panel" id="architecture-detail" aria-live="polite">
        <span>{item.scope ?? (project.source ? "Repository documented" : "Portfolio record")}</span>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
        <small>{item.technology}</small>
      </div>
    </div>
  );
}

function CaseStudyPage({ project, navigate }: { project: Project; navigate: Navigate }) {
  const proofWork = project.slug === "proofwork";

  return (
    <div className="inner-page case-study">
      <header className="case-hero">
        <RouteLink to="/work" navigate={navigate} className="back-link">← All work</RouteLink>
        <div className="case-hero-main">
          <div>
            <p className="eyebrow"><span>Case study</span>{project.category}</p>
            <h1>{project.title}</h1>
            <p className="section-description">{project.description}</p>
          </div>
          <div className="case-meta">
            <div><span>Status</span><StatusBadge status={project.status} /></div>
            <div><span>Contribution</span><strong>{project.contribution}</strong></div>
            <div><span>Evidence</span>{project.source || project.demo ? <ProjectSources project={project} /> : <strong>Portfolio record</strong>}</div>
          </div>
        </div>
      </header>

      <section className="case-visual" aria-label={`${project.title} abstract project cover`}>
        <span>{project.category}</span>
        <strong>{project.title.slice(0, 2).toUpperCase()}</strong>
        <i />
      </section>

      <section className="inner-section case-copy-grid">
        <aside>
          <span>Case index</span>
          {["Overview", "Problem", "Architecture", "Implementation", "Security", "Status"].map((item, index) => (
            <a href={`#case-${item.toLowerCase()}`} key={item}>0{index + 1} / {item}</a>
          ))}
        </aside>
        <div className="case-narrative">
          <CaseBlock id="overview" index="01" title="Project overview">
            <p>{project.description}</p>
            {proofWork && <p>ProofWork received an initial ranking of 7th among 100+ projects and subsequently advanced to 4th position from the top seven.</p>}
          </CaseBlock>
          <CaseBlock id="problem" index="02" title="Problem and objectives">
            <p>The project explores how software can make a specific workflow more transparent, useful, and trustworthy. Confirmed user research, constraints, and success criteria can be added when project documentation is supplied.</p>
          </CaseBlock>
          <CaseBlock id="architecture" index="03" title="Interactive architecture explorer">
            <p className="case-note">Select a component to see its role and documented scope.</p>
            <ArchitectureExplorer project={project} />
          </CaseBlock>
          <CaseBlock id="implementation" index="04" title="Implementation record">
            <p>{project.contribution}</p>
            <ProjectSources project={project} />
          </CaseBlock>
          <CaseBlock id="security" index="05" title="Security decisions">
            <p>Security review and audit evidence are pending.</p>
          </CaseBlock>
          <CaseBlock id="status" index="06" title="Results and current status">
            <p><StatusBadge status={project.status} />{proofWork ? " Advanced to fourth place from the top seven." : " Current project status."}</p>
          </CaseBlock>
        </div>
      </section>
      <CrossLink navigate={navigate} to="/work" label="Continue exploring" title="Return to all engineering work" />
    </div>
  );
}

function CaseBlock({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return (
    <article className="case-block" id={`case-${id}`}>
      <span>{index}</span>
      <h2>{title}</h2>
      {children}
    </article>
  );
}

const certificates: EvidenceDocument[] = [];

function AchievementsPage({ navigate }: { navigate: Navigate }) {
  return (
    <div className="inner-page achievements-page">
      <PageHero index="09 / Recognition" label="Milestones and evidence" title="Recognition &" accent="Milestones" description="A careful record of confirmed competition progress, selections, experience, and credentials." />
      <section className="inner-section achievement-layout">
        <div className="inner-section-title"><span>A / Competitions</span><h2>Recognition</h2></div>
        <Reveal><article className="achievement-feature achievement-ranking">
          <span className="achievement-result" aria-hidden="true">4th</span>
          <div><small>ProofWork / competition recognition</small><h3>Initially ranked 7th among 100+ projects, then advanced to 4th position from the top seven.</h3><p>Organizer and confirmed date remain editable until supporting details are supplied.</p></div>
        </article></Reveal>
        <Reveal className="stagger-2"><article className="achievement-row achievement-selection">
          <span>02</span><div><small>Selection</small><h3>Meta Global AI Developer Hackathon — Indie Track</h3><p>Presented as a selection, not an award. Date and supporting evidence pending.</p></div>
        </article></Reveal>
      </section>
      <section className="inner-section split-record">
        <div>
          <div className="inner-section-title"><span>B / Experience</span><h2>Professional timeline</h2></div>
          <TimelineItem marker="Internship / year listed: 2026" title="DeFi Labs" text="Blockchain / Web3 Developer internship entry is supported by the supplied résumé; precise dates and completion status remain to be confirmed.">
            <DocumentPreview document={resumeDocument} label="Preview résumé" />
          </TimelineItem>
          <TimelineItem marker="Ongoing" title="Independent engineering practice" text="Full-stack, blockchain, applied AI, and system-design learning through project work." />
        </div>
        <div id="certificates">
          <div className="inner-section-title"><span>C / Credentials</span><h2>Certificates</h2></div>
          {certificates.length ? (
            <div className="credential-documents">
              {certificates.map((document) => <DocumentPreview key={document.url} document={document} label={document.title} />)}
            </div>
          ) : (
            <EmptyState title="Certificate previews pending" text="Certificate documents and issuer links can be added when supplied." />
          )}
        </div>
      </section>
      <CrossLink navigate={navigate} to="/about" label="Personal record" title="Read the full background" />
    </div>
  );
}

function TimelineItem({ marker, title, text, children }: { marker: string; title: string; text: string; children?: React.ReactNode }) {
  return <article className="timeline-item"><span /><div><small>{marker}</small><h3>{title}</h3><p>{text}</p>{children}</div></article>;
}

const researchTracks = [
  { id: "blockchain", title: "Blockchain Systems", status: "Experimenting", description: "Smart contract architecture, verification, decentralized applications, and blockchain security.", work: "/work/proofwork?component=milestones#case-architecture", workLabel: "ProofWork contract workflows" },
  { id: "ai", title: "Applied AI", status: "Experimenting", description: "AI agents, LLM workflows, retrieval-augmented generation, and AI-assisted verification.", work: "/work/supplyfin?component=document-ai#case-architecture", workLabel: "SupplyFin document intelligence exploration" },
  { id: "security", title: "Cybersecurity", status: "Researching", description: "Threat modeling, access control, secure system design, and defensive security." },
  { id: "cryptography", title: "Future Cryptography", status: "Researching", description: "Post-quantum awareness, cryptographic research, key management, and migration considerations." },
];

const researchLinks = [
  { tracks: ["blockchain", "security"], subject: "Threat modeling for smart-contract permissions and state changes." },
  { tracks: ["blockchain", "cryptography"], subject: "Long-term signature and verification assumptions in decentralized systems." },
  { tracks: ["ai", "security"], subject: "Trust boundaries and data exposure in AI-assisted verification." },
  { tracks: ["security", "cryptography"], subject: "Key management and migration planning as cryptographic requirements change." },
];

function LabPage({ navigate }: { navigate: Navigate }) {
  const [active, setActive] = useState(researchTracks[0].id);
  const selected = researchTracks.find((track) => track.id === active) ?? researchTracks[0];
  const connections = researchLinks.filter(({ tracks }) => tracks.includes(active)).map(({ tracks, subject }) => ({
    track: researchTracks.find(({ id }) => tracks.includes(id) && id !== active)!,
    subject,
  }));
  return (
    <div className="inner-page lab-page">
      <PageHero index="10 / Aether Lab" label="Research and experimentation" title="Aether" accent="Lab" description="Explore how research questions connect across engineering disciplines." />
      <section className="inner-section research-system" aria-label="Research relationship graph">
        <ConnectedNodes title="Aether Lab" label="Research tracks"
          nodes={researchTracks.map(({ id, title, status }) => ({ id, title, detail: status }))}
          value={active} related={connections.map(({ track }) => track.id)} onSelect={setActive} />
        <div className="research-detail">
          <div aria-live="polite">
            <StatusBadge status={selected.status} />
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
          </div>
          {selected.work && <RouteLink className="evidence-button" to={selected.work} navigate={navigate}>{selected.workLabel} →</RouteLink>}
          <ul className="research-connections" aria-label="Connected research">
            {connections.map(({ track, subject }) => (
              <li key={track.id}><button type="button" onClick={() => setActive(track.id)}>{track.title} →</button><p>{subject}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <CrossLink navigate={navigate} to="/insights" label="Technical thinking" title="Visit Insights" />
    </div>
  );
}

function AboutPage({ navigate }: { navigate: Navigate }) {
  return (
    <div className="inner-page about-page">
      <PageHero index="11 / About" label="Professional direction" title="About Abdul" accent="Muqeet Rehan" description="A developing engineering practice grounded in curiosity, practical systems, and responsible technical decision-making." />
      <section className="inner-section about-editorial">
        <div className="about-portrait-placeholder"><span>AMR</span><small>Professional portrait may be added when supplied</small></div>
        <div className="about-story">
          <p className="intro">I’m a BCS student and engineer building toward a career across full-stack products, blockchain infrastructure, and applied artificial intelligence.</p>
          <p>I’m interested in how systems become useful, trustworthy, and understandable—not simply how many technologies they contain. That perspective shapes how I approach product architecture, smart contracts, intelligent workflows, and security.</p>
          <p>My direction is deliberately interdisciplinary: deepen the fundamentals of software engineering, explore decentralized trust where it is genuinely useful, apply AI with clear operational purpose, and design every layer with security in mind.</p>
          <div className="principles-grid">
            <div><span>01</span><h3>Practical first</h3><p>Start with the problem and the people affected.</p></div>
            <div><span>02</span><h3>Evidence over effects</h3><p>Let working systems and honest documentation establish credibility.</p></div>
            <div><span>03</span><h3>Secure by thought</h3><p>Treat security as a design responsibility, not a final checklist.</p></div>
          </div>
        </div>
      </section>
      <section className="inner-section journey">
        <div className="inner-section-title"><span>Professional timeline</span><h2>Development journey</h2></div>
        <TimelineItem marker="Academic foundation" title="Bachelor of Computer Science" text="Coursework and dates can be expanded when confirmed." />
        <TimelineItem marker="Practice" title="Full-stack engineering" text="Building product interfaces, APIs, and connected application systems." />
        <TimelineItem marker="Specialization" title="Blockchain and applied AI" text="Exploring verifiable systems, decentralized workflows, and useful intelligent automation." />
        <TimelineItem marker="Direction" title="Secure, thoughtful systems" text="Growing toward technically rigorous engineering roles and meaningful product work." />
      </section>
      <CrossLink navigate={navigate} to="/contact" label="Work together" title="Start a conversation" />
    </div>
  );
}

function InsightsPage({ navigate }: { navigate: Navigate }) {
  return (
    <div className="inner-page insights-page">
      <PageHero index="12 / Insights" label="Technical writing" title="Notes on" accent="Engineering" description="A future collection for considered writing on architecture, security, AI engineering, Solana, system design, and lessons from building." />
      <section className="inner-section insights-empty">
        <div className="insights-categories">
          {["Blockchain Architecture", "Smart Contract Security", "AI Engineering", "Solana Development", "System Design", "Engineering Lessons"].map((item) => <span key={item}>{item}</span>)}
        </div>
        <EmptyState title="Writing in preparation" text="No invented publications are shown. This collection will become visible as real technical articles are published." />
      </section>
      <CrossLink navigate={navigate} to="/aether-lab" label="In the meantime" title="Explore active research tracks" />
    </div>
  );
}

function ContactPage() {
  return (
    <div className="inner-page contact-page">
      <PageHero index="13 / Contact" label="New enquiries" title="Have an idea" accent="worth building?" description="Let’s connect and explore meaningful engineering opportunities." />
      <section className="inner-section contact-page-layout">
        <div>
          <h2>Start with a clear conversation.</h2>
          <p>Share the opportunity, problem, or collaboration you have in mind. Use the channels below to get in touch or prepare an enquiry for your email app.</p>
          <div className="contact-methods">
            <a href="mailto:shayanmuqeet@gmail.com">01 — Professional email <span>↗</span></a>
            <a href="https://www.linkedin.com/in/abdul-muqeet-rehan-23bb44375" target="_blank" rel="noreferrer">02 — LinkedIn <span>↗</span></a>
            <a href="https://github.com/Raja-Shayyam" target="_blank" rel="noreferrer">03 — GitHub <span>↗</span></a>
            <a href="/resume/abdul-muqeet-rehan-resume.pdf" target="_blank" rel="noreferrer">04 — Résumé <span>↗</span></a>
          </div>
        </div>
        <ContactForm rows={6} requirePurpose />
      </section>
    </div>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="designed-empty"><span aria-hidden="true">+</span><div><h3>{title}</h3><p>{text}</p></div></div>;
}

function CrossLink({ navigate, to, label, title }: { navigate: Navigate; to: string; label: string; title: string }) {
  return <section className="cross-link"><span>{label}</span><RouteLink to={to} navigate={navigate}>{title} <i>→</i></RouteLink></section>;
}

export default function InnerPage({ path, navigate }: { path: string; navigate: Navigate }) {
  const project = projects.find((item) => projectPath(item) === path);
  if (project) return <CaseStudyPage project={project} navigate={navigate} />;
  if (path === "/journey") return <JourneyPage navigate={navigate} />;
  if (path === "/work") return <WorkPage navigate={navigate} />;
  if (path === "/expertise") return <SkillsPage navigate={navigate} />;
  if (path === "/tools") return <ToolsPage navigate={navigate} />;
  if (path === "/services") return <ServicesPage navigate={navigate} />;
  if (path === "/achievements") return <AchievementsPage navigate={navigate} />;
  if (path === "/aether-lab") return <LabPage navigate={navigate} />;
  if (path === "/about") return <AboutPage navigate={navigate} />;
  if (path === "/insights") return <InsightsPage navigate={navigate} />;
  if (path === "/contact") return <ContactPage />;
  return (
    <div className="inner-page">
      <PageHero index="404" label="Page not found" title="Lost in the" accent="Aether" description="The requested page does not exist or has moved." />
      <CrossLink navigate={navigate} to="/" label="Return" title="Back to the homepage" />
    </div>
  );
}
