import Image from "next/image";
import Link from "next/link";
import Meta from "../components/site/Meta";
import { Counter, Reveal } from "../components/site/motion";
import { ArticleRows, ProjectRows } from "../components/site/Rows";
import About, { SkillStrip } from "../components/site/About";
import Learn from "../components/site/learn/Learn";
import { getContent } from "../lib/content";

const FEATURED = 4;

// The headline, split into words so they can rise in one after another.
const HEADLINE = [["Hi,", "I’m", "photo", "Pamudu."], ["I", "build", "for", "the", "web."]];

function Headline() {
  let delay = 120;
  const word = (text) => {
    const style = { animationDelay: `${(delay += 70)}ms` };
    if (text === "photo") {
      return (
        <span className="me" style={style}>
          <Image src="/avatar3.png" alt="" fill priority sizes="260px" style={{ objectFit: "cover", objectPosition: "50% 24%" }} />
        </span>
      );
    }
    return <span className={text === "web." ? "mark" : undefined} style={style}>{text}</span>;
  };
  return (
    <h1 aria-label="Hi, I’m Pamudu. I build for the web.">
      <span aria-hidden="true">
        {HEADLINE.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {line.map((text, j) => (
              <span key={text}>
                {j > 0 && " "}
                <span className="w">{word(text)}</span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}

export default function Home({ projects, projectCount, articles, articleCount, about }) {
  return (
    <>
      <Meta
        title="Pamudu Chandeepa · Software engineer"
        description="Pamudu Chandeepa is a software engineer at WIWIS AI and a Computer Science & Engineering student at the University of Moratuwa, Sri Lanka."
      />
      <section className="hero">
        <div>
          <p className="mono label">
            <i />
            Pamudu Chandeepa · Software engineer · Sri Lanka
          </p>
          <Headline />
        </div>
        <div className="under">
          <Reveal as="p" className="lead">
            Software engineer at WIWIS AI and Computer Science &amp; Engineering student at the University of Moratuwa. I build web apps end to end, and I lead the projects and events around them.
          </Reveal>
          <Reveal className="side">
            <div className="nums">
              <div><Counter to={3} /><span>years building</span></div>
              <div><Counter to={10} /><span>finished projects</span></div>
              <div><Counter to={5} /><span>clients</span></div>
            </div>
            <div className="acts">
              <Link className="pill go" href="/projects">See my work</Link>
              <a className="pill" href="#learn">How things work</a>
            </div>
          </Reveal>
        </div>
      </section>

      <SkillStrip skills={about.skills} />

      <section className="band" id="work">
        <div className="head">
          <div>
            <p className="mono label"><i />Work</p>
            <Reveal as="h2">Selected work</Reveal>
          </div>
        </div>
        <ProjectRows projects={projects} />
        {projectCount > 0 && (
          <Link className="allrow" href="/projects">
            <span>All {projectCount} projects</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </section>

      <Learn />

      <About {...about} />

      <section className="band" id="writing" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="head">
          <div>
            <p className="mono label"><i />Writing</p>
            <Reveal as="h2">Latest writing</Reveal>
          </div>
          <Reveal as="p" className="intro soft">Articles I’ve written, mostly for people starting out in programming.</Reveal>
        </div>
        <ArticleRows articles={articles} brief />
        {articleCount > 0 && (
          <Link className="allrow" href="/articles">
            <span>All {articleCount} articles</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </section>
    </>
  );
}

export async function getStaticProps() {
  const [projects, articles, services, skills, experience, awards, certifications, personalInfo] = await Promise.all(
    ["projects", "articles", "services", "skills", "experience", "awards", "certifications", "personal-info"].map(getContent)
  );
  return {
    props: {
      projects: projects.slice(0, FEATURED),
      projectCount: projects.length,
      articles: articles.slice(0, FEATURED),
      articleCount: articles.length,
      about: { services, skills, experience, awards, certifications, personalInfo },
    },
    // Changes from the admin panel refresh the page straight away; this is a fallback.
    revalidate: 60,
  };
}
