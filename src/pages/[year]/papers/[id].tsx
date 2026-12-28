import { faClock } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getConference } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Layout } from "@ui/Layout";
import { Link } from "@shared/ui/Link";
import nextI18NextConfig from "@shared/config/next-i18next.config.mjs";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";
import { date, time } from "@shared/utils";
import { getPaperDetail, getPaperIds } from "@shared/lib/data";

type Props = Awaited<ReturnType<typeof getStaticProps>>["props"];

export const getStaticPaths = () => {
  return {
    paths: nextI18NextConfig.i18n.locales.flatMap((locale) =>
      getYearsWithPage("papers").flatMap((year) =>
        getPaperIds(year).map((id) => ({ params: { year, id }, locale })),
      ),
    ),
    fallback: false,
  };
};
export const getStaticProps = async (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  const id = context.params?.["id"];
  if (typeof year !== "string" || typeof id !== "string") throw new Error("Missing params");
  const site = getConference(year);

  return {
    props: {
      ...(await serverSideTranslations(
        context.locale ?? "en",
        ["common", "paper"],
        nextI18NextConfig,
      )),
      site,
      ...getPaperDetail(site, Number(id)),
    },
  };
};
const PaperPage = (props: Props) => {
  const { site, paper, session, track, start, duration } = props;
  const { t } = useTranslation("paper");
  const program = `/${site.year}/program`;

  return (
    <Layout active="program" site={site} title={t("title", { id: paper.id })}>
      <article className="container mx-auto md:w-2/3 py-12 px-4 break-words">
        <nav aria-label="Breadcrumbs" className="truncate text-sm sm:text-base max-w-sm mb-8">
          <Link variant="text" href={program}>
            {t("program.label")}
          </Link>
          <span className="mx-2">/</span>
          <Link variant="text" href={`${program}#${track.slug}`}>
            {t("track.label", { letter: track.letter })}
          </Link>
          <span className="mx-2">/</span>
          <Link variant="text" href={`${program}#${session}`}>
            {session}
          </Link>
          <span className="mx-2">/</span>
          {paper.title}
        </nav>
        <Typography
          as="h1"
          className="text-2xl md:text-3xl text-center md:text-left leading-7 font-extrabold"
        >
          {paper.title}
        </Typography>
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
            <Link variant="text" href={`/${site.year}/keynotes/${paper.slug}`}>
              {t("keynoteAbstract.label")}
            </Link>
          )}
        </div>
      </article>
    </Layout>
  );
};
export default PaperPage;
