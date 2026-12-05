import Meta from "../../components/site/Meta";
import { Reveal } from "../../components/site/motion";
import { ArticleRows, Filters, useCategoryFilter } from "../../components/site/Rows";
import { getContent } from "../../lib/content";

export default function Articles({ articles }) {
  const filter = useCategoryFilter(articles);
  return (
    <>
      <Meta
        title="Writing · Pamudu Chandeepa"
        description="Articles by Pamudu Chandeepa, mostly for people starting out in programming."
      />
      <header className="pagehead">
        <p className="mono label"><i />Writing · {articles.length} articles</p>
        <Reveal as="h1">Writing</Reveal>
        <div className="head" style={{ marginTop: 28, marginBottom: 0 }}>
          <Reveal as="p" className="intro soft">Articles I’ve written, mostly for people starting out in programming. Each one opens in a new tab.</Reveal>
          <Filters {...filter} />
        </div>
      </header>
      <section className="band" style={{ paddingTop: 0 }} aria-label="All articles">
        <ArticleRows key={filter.only} articles={filter.shown} />
      </section>
    </>
  );
}

export async function getStaticProps() {
  return { props: { articles: await getContent("articles") }, revalidate: 60 };
}
