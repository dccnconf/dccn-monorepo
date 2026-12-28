import type { Components } from "react-markdown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getConference } from "@shared/lib/data";
import { getSpeakers } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { KeynoteSpeakerCard } from "@ui/KeynoteSpeakers";
import { Layout } from "@ui/Layout";
import { Link } from "@shared/ui/Link";
import { getKeynote as loadKeynote } from "@shared/lib/data";
import { default as Markdown } from "react-markdown";
import nextI18NextConfig from "@shared/config/next-i18next.config.mjs";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { SpeakerSmallCard } from "@ui/KeynoteSpeakers";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";
import { faFilePdf, faStar } from "@fortawesome/free-regular-svg-icons";

type Props = Awaited<ReturnType<typeof getStaticProps>>["props"];

const markdownComponents: Components = {
  a: ({ href, children, title }) =>
    href === undefined ? (
      <>{children}</>
    ) : (
      <Link variant="text" isExternal href={href} title={title}>
        {children}
      </Link>
    ),
};

export const getStaticPaths = () => {
  return {
    paths: nextI18NextConfig.i18n.locales.flatMap((locale) =>
      getYearsWithPage("keynotes").flatMap((year) =>
        getSpeakers(year)
          .filter((speaker) => !speaker.tba)
          .map((speaker) => ({ params: { year, slug: speaker.slug }, locale })),
      ),
    ),
    fallback: false,
  };
};
export const getStaticProps = async (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  const slug = context.params?.["slug"];
  if (typeof year !== "string" || typeof slug !== "string") throw new Error("Missing params");

  return {
    props: {
      ...(await serverSideTranslations(
        context.locale ?? "en",
        ["common", "keynote"],
        nextI18NextConfig,
      )),
      site: getConference(year),
      keynote: loadKeynote(year, slug),
    },
  };
};
const KeynotePage = (props: Props) => {
  const { site, keynote } = props;
  const { t } = useTranslation("keynote");

  return (
    <Layout active="conference" site={site} title={t("title")}>
      <section className="container mx-auto my-12 py-12">
        <article className="container mx-auto md:w-2/3 pb-12 p-8">
          <Typography className="mb-1 font-extrabold md:text-2xl text-indigo-600">
            <FontAwesomeIcon icon={faStar} />
            <span className="ml-2">{t("label")}</span>
          </Typography>
          <Typography
            as="h1"
            className="text-2xl md:text-4xl text-center md:text-left leading-10 font-extrabold"
          >
            {keynote.title}
          </Typography>
          <SpeakerSmallCard speaker={keynote.speaker} className="mt-4 font-medium text-gray-600" />
          {keynote.speaker.coauthor ? (
            <SpeakerSmallCard
              speaker={keynote.speaker.coauthor}
              className="mt-4 font-medium text-gray-600"
            />
          ) : null}
          <div className="my-12 text-xl leading-tight text-gray-700 markdown-box">
            <Markdown components={markdownComponents}>{keynote.abstract}</Markdown>
          </div>
          {keynote.speaker.presentation ? (
            <Link variant="text" isExternal href={keynote.speaker.presentation} target="_blank">
              <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-2 text-purple-500" />
              {t("presentation.label")}
            </Link>
          ) : null}
        </article>
        <div className="container mx-auto mt-12 bg-indigo-100">
          <div className="container md:w-2/3 mx-auto p-8 items-start">
            <Typography
              as="h3"
              className="text-2xl md:text-4xl font-extrabold text-center lg:text-center"
            >
              {t("speaker.title")}
            </Typography>
            <div className="flex-grow w-full mt-12">
              <KeynoteSpeakerCard speaker={keynote.speaker} enableLink={false} />
              <div className="mt-12 md:text-lg leading-tight text-gray-800 markdown-box">
                <Markdown components={markdownComponents}>{keynote.bio}</Markdown>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default KeynotePage;
