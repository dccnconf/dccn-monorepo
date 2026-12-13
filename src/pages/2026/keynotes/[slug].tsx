import type { Components } from "react-markdown";
import { conference } from "@shared/lib/conference";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { GetStaticPropsContext } from "next";
import { KeynoteSpeakerCard } from "@ui/KeynoteSpeakerCard";
import { Layout } from "@ui/Layout";
import { Link } from "@shared/ui/Link";
import { keynote as loadKeynote } from "@shared/lib/keynotes";
import { default as Markdown } from "react-markdown";
import { speakers } from "@shared/lib/people";
import { SpeakerSmallCard } from "@ui/SpeakerSmallCard";
import { Typography } from "@shared/ui/Typography";
import { faFilePdf, faStar } from "@fortawesome/free-regular-svg-icons";

type Props = ReturnType<typeof getStaticProps>["props"];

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
    paths: speakers()
      .filter((s) => !s.tba)
      .map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
};
export const getStaticProps = (context: GetStaticPropsContext) => {
  const slug = context.params?.["slug"];
  if (typeof slug !== "string") throw new Error("Missing speaker");
  return { props: { site: conference(), keynote: loadKeynote(slug) } };
};
const KeynotePage = ({ site, keynote }: Props) => {
  return (
    <Layout active="conference" site={site} title="Keynote">
      <section className="container mx-auto my-12 py-12">
        <article className="container mx-auto md:w-2/3 pb-12 p-8">
          <Typography className="mb-1 font-extrabold md:text-2xl text-indigo-600">
            <FontAwesomeIcon icon={faStar} />
            <span className="ml-2">Keynote</span>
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
            <Link
              variant="text"
              isExternal
              href={
                keynote.speaker.presentation.startsWith("/")
                  ? `/${site.year}${keynote.speaker.presentation}`
                  : keynote.speaker.presentation
              }
              target="_blank"
            >
              <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-2 text-purple-500" />
              Presentation
            </Link>
          ) : null}
        </article>
        <div className="container mx-auto mt-12 bg-indigo-100">
          <div className="container md:w-2/3 mx-auto p-8 items-start">
            <Typography
              as="h3"
              className="text-2xl md:text-4xl font-extrabold text-center lg:text-center"
            >
              About the speaker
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
