import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Peek from "./Peek";

const number = (i) => String(i + 1).padStart(2, "0");
const lastYear = (date) => (String(date).match(/\d{4}/g) || []).pop() || "";
const linkLabel = (link) => (/github\.com/i.test(link) ? "See the code" : "Visit the site");

const Plus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

// Category filter: "All" plus every category used, in the order they appear.
export function useCategoryFilter(items) {
  const [only, setOnly] = useState("All");
  const categories = useMemo(() => [...new Set(items.map((item) => item.category))], [items]);
  const shown = only === "All" ? items : items.filter((item) => item.category === only);
  return { categories, only, setOnly, shown };
}

export function Filters({ categories, only, setOnly }) {
  if (categories.length < 2) return null;
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {["All", ...categories].map((category) => (
        <button key={category} type="button" aria-pressed={only === category} onClick={() => setOnly(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}

// Projects as numbered rows. Each one opens to show the picture and details.
export function ProjectRows({ projects }) {
  const area = useRef(null);
  if (!projects.length) return <p className="empty">No projects here yet.</p>;
  return (
    <>
      <div className="rows" ref={area}>
        {projects.map((project, i) => (
          <details key={project.id}>
            <summary className="row" data-peek={project.image}>
              <span className="mono soft">{number(i)}</span>
              <h3>{project.title}</h3>
              <span className="tag soft">{project.category}</span>
              <span className="yr mono soft">{lastYear(project.date)}</span>
              <span className="plus" aria-hidden="true">
                <Plus />
              </span>
            </summary>
            <div className="detail">
              <div className="shot">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div className="text">
                {project.description.map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
                <p className="meta mono">{project.date}</p>
                {project.skills?.length > 0 && (
                  <ul className="chips" aria-label="Skills used">
                    {project.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                )}
                {project.link && (
                  <a className="pill go" href={project.link} target="_blank" rel="noopener noreferrer">
                    {linkLabel(project.link)} ↗
                  </a>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
      <Peek area={area} />
    </>
  );
}

// Articles as rows that open the article. `brief` leaves out the summaries.
export function ArticleRows({ articles, brief = false }) {
  const area = useRef(null);
  if (!articles.length) return <p className="empty">No articles here yet.</p>;
  return (
    <>
      <div className="rows" ref={area}>
        {articles.map((article, i) => (
          <a key={article.id} className="row post" href={article.link} target="_blank" rel="noopener noreferrer" data-peek={article.image}>
            <span className="mono soft">{number(i)}</span>
            <div>
              <h3>{article.title}</h3>
              {!brief && article.description && <p className="soft">{article.description}</p>}
            </div>
            <span className="tag soft">{article.category}</span>
            <span className="yr mono soft">{article.date}</span>
            <span className="plus" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        ))}
      </div>
      <Peek area={area} />
    </>
  );
}
