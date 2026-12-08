const filters = ["All", "Blockchain", "Full-Stack", "AI", "Fintech"] as const;

export type ProjectFilter = (typeof filters)[number];

export function matchesProjectFilter(filter: ProjectFilter, category: string, tags: string[]) {
  return filter === "All" || category.includes(filter) || tags.some((tag) => tag.includes(filter));
}

export default function WorkIntro({
  heading: Heading,
  filter,
  onFilterChange,
}: {
  heading: "h1" | "h2";
  filter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
}) {
  return (
    <>
      <header className="section-heading work-heading">
        <p className="eyebrow">
          <span>02 —</span> SELECTED WORK
        </p>
        <Heading>Projects built to solve real problems.</Heading>
        <p className="section-description">
          Explore the engineering behind products, experiments and practical digital solutions.
        </p>
      </header>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item}
            key={item}
            onClick={() => onFilterChange(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
