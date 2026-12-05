import Meta from "../../components/site/Meta";
import { Reveal } from "../../components/site/motion";
import { Filters, ProjectRows, useCategoryFilter } from "../../components/site/Rows";
import { getContent } from "../../lib/content";

export default function Projects({ projects }) {
  const filter = useCategoryFilter(projects);
  return (
    <>
      <Meta
        title="Projects · Pamudu Chandeepa"
        description="Software I’ve built and events I’ve led, from booking platforms to university festivals."
      />
      <header className="pagehead">
        <p className="mono label"><i />Work · {projects.length} projects</p>
        <Reveal as="h1">Projects</Reveal>
        <div className="head" style={{ marginTop: 28, marginBottom: 0 }}>
          <Reveal as="p" className="intro soft">Software I’ve built and events I’ve led. Open any project to read more.</Reveal>
          <Filters {...filter} />
        </div>
      </header>
      <section className="band" style={{ paddingTop: 0 }} aria-label="All projects">
        <ProjectRows key={filter.only} projects={filter.shown} />
      </section>
    </>
  );
}

export async function getStaticProps() {
  return { props: { projects: await getContent("projects") }, revalidate: 60 };
}
