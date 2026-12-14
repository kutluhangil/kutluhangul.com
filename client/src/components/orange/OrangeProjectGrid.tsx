import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import type { PortfolioProject } from "@/lib/projects";

const FEATURED_COUNT = 6;

export function OrangeProjectGrid({ projects }: { projects: PortfolioProject[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, FEATURED_COUNT);

  return (
    <div className="nb-page-gutter">
      <ul id="orange-project-grid" className="orange-project-grid" aria-label="Live projects">
        {visible.map((project) => (
          <li key={project.slug} className="orange-project">
            <Link className="orange-project-preview nb-focus" href={`/work/${project.slug}`}>
              <img src={project.image} alt="" loading="lazy" decoding="async" width={960} height={540} />
              <div className="orange-project-caption">
                {project.language && <p className="nb-label">{project.language}</p>}
                <h3 className="mt-1 text-xl font-bold">{project.name}</h3>
              </div>
            </Link>
            <a
              className="orange-project-live nb-focus"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.name} (opens in a new tab)`}
            >
              <ArrowUpRight size={19} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      {projects.length > FEATURED_COUNT && (
        <button
          className="nb-button-ghost nb-focus mt-8"
          type="button"
          aria-controls="orange-project-grid"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show featured projects" : `Show all ${projects.length} live projects`}
        </button>
      )}
    </div>
  );
}
