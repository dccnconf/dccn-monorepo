import type { GetStaticPropsContext } from "next";
import { default as Link } from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { Layout } from "@ui/Layout";
import { conference } from "@shared/lib/conference";
import { paperIds, paperDetail } from "@shared/lib/program";
import { time, date } from "@shared/lib/format";
export const getStaticPaths = () => {
  return {
    paths: paperIds().map((id) => ({ params: { id } })),
    fallback: false,
  };
};
export const getStaticProps = (context: GetStaticPropsContext) => {
  const site = conference();
  return { props: { site, ...paperDetail(site, Number(context.params?.["id"])) } };
};
const PaperPage = ({
  site,
  paper,
  session,
  track,
  start,
  duration,
}: ReturnType<typeof getStaticProps>["props"]) => {
  const program = `/${site.year}/program`;
  return (
    <Layout active="program" site={site} title={`Paper #${String(paper.id)}`}>
      <article className="container mx-auto md:w-2/3 py-12 px-4 break-words">
        <nav aria-label="Breadcrumbs" className="truncate text-sm sm:text-base max-w-sm mb-8">
          <Link className="text-blue-500 hover:underline" href={program}>
            Program
          </Link>
          <span className="mx-2">/</span>
          <Link className="text-blue-500 hover:underline" href={`${program}#${track.slug}`}>
            Track {track.letter}
          </Link>
          <span className="mx-2">/</span>
          <Link className="text-blue-500 hover:underline" href={`${program}#${session}`}>
            {session}
          </Link>
          <span className="mx-2">/</span>
          {paper.title}
        </nav>
        <h1 className="text-2xl md:text-3xl text-center md:text-left leading-7 font-extrabold">
          {paper.title}
        </h1>
        <div className="mt-4 text-lg text-gray-600 font-medium">{paper.authors.join(", ")}</div>
        <div className="mt-5 border-b-2 font-bold text-indigo-600">
          <time dateTime={start}>
            {time(start)} MSK, {date(start)}
          </time>
          <FontAwesomeIcon icon={faClock} className="ml-4 mr-1" />
          {duration}
        </div>
        <div className="mt-8 mb-12 text-xl leading-tight text-gray-700 markdown-box">
          {paper.abstract}
          {paper.type === "plenary" && paper.slug && (
            <Link
              href={`/${site.year}/keynotes/${paper.slug}`}
              className="text-blue-500 hover:underline"
            >
              Keynote abstract
            </Link>
          )}
        </div>
      </article>
    </Layout>
  );
};
export default PaperPage;
