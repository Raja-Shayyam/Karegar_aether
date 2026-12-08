import { projectPath, technologyForTag, type Project } from "./projectCatalog";
import RouteLink from "./RouteLink";

type Props = { project: Project; navigate: (path: string) => void };
const explorerTechnologies = new Set(["React", "Node.js", "MongoDB", "Solidity", "Solana", "Applied AI", "Bitcoin Lightning"]);

export function ProjectSources({ project }: { project: Project }) {
  const links = [project.source, project.demo].filter((link) => link !== undefined);
  if (!links.length) return null;
  return (
    <div className="project-sources">
      {links.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>
      ))}
    </div>
  );
}

export default function ProjectConnections({ project, navigate }: Props) {
  return (
    <>
      <div className="chip-row" aria-label="Project technology">
        {project.stack.map((tag) => {
          const technology = technologyForTag(project, tag);
          return technology && explorerTechnologies.has(technology)
            ? <RouteLink key={tag} to={"/tools?tech=" + encodeURIComponent(technology)} navigate={navigate}>{tag}</RouteLink>
            : <span key={tag}>{tag}</span>;
        })}
      </div>
      <div className="project-connections">
        <small>Architecture</small>
        <ul>
          {project.architecture.slice(0, 3).map((component) => (
            <li key={component.id}>
              <RouteLink to={projectPath(project, component)} navigate={navigate}>{component.title}</RouteLink>
            </li>
          ))}
        </ul>
      </div>
      <ProjectSources project={project} />
    </>
  );
}
